<script setup lang="ts">
  import BarContainer from '../components/bar/BarContainer.vue';
  import BarSuggestion from '../components/bar/BarSuggestion.vue';
  import SlideOverContainer from '../components/slide/SlideOverContainer.vue';

  let controller: AbortController | null = null;

  const { addActiveClass, removeActiveClass } = useDomClasses();
  const { fetchSuggestion } = useFetch();

  const config = useConfigStore();

  const barVisible = ref(false);
  const barPosition = ref({ x: 0, y: 0 });
  const barSuggestionPosition = ref({ x: 0, y: 0 });
  const barSuggestionVisible = ref(false);
  const suggestionIsLoading = ref(false);
  const suggestionText = ref('');

  const { rects, text: selectedText, selection, ranges } = useTextSelection();
  const activeElement = useActiveElement();
  const { x: mouseX, y: mouseY } = useMouse();

  const isEditableElement = computed(() => {
    if (!activeElement.value) return false;
    return (
      (activeElement.value instanceof HTMLDivElement &&
        activeElement.value.isContentEditable) ||
      activeElement.value instanceof HTMLTextAreaElement
    );
  });

  const anyBarVisible = computed(() => {
    return barVisible.value === true || barSuggestionVisible.value === true;
  });

  // function to get tab url
  //@ts-ignore
  function getTabUrl() {
    const location = useBrowserLocation();
    return location.value.href;
  }

  const hideBar = () => {
    if (barVisible.value === false) return;
    barVisible.value = false;
  };

  const showBar = () => {
    if (barVisible.value === true) return;
    barVisible.value = true;
  };

  const hideSuggestionBar = () => {
    if (barSuggestionVisible.value === false) return;
    barSuggestionVisible.value = false;
  };

  const showSuggestionBar = () => {
    if (barSuggestionVisible.value === true) return;
    barSuggestionVisible.value = true;
  };

  const fetchData = useDebounceFn((text: string) => {
    controller = new AbortController();
    const signal = controller.signal;

    showSuggestionBar();
    suggestionIsLoading.value = true;

    fetchSuggestion(text, signal)
      .then((responseText) => {
        suggestionText.value = responseText;
      })
      .catch(() => {
        //
      })
      .finally(() => {
        suggestionIsLoading.value = false;
      });
  }, config.settings.debounceSuggestionTime);

  function getTextCursorXY() {
    const x = rects.value[0]?.x ?? 0;
    const y = rects.value[0]?.y ?? 0;
    // console.log('getTextCursorXY', x, y);
    return { x, y };
  }

  function updateBarPos(useMousePos = false) {
    const leftOffset = 5;
    const topOffset = 20;
    if (useMousePos) {
      barPosition.value.x = mouseX.value + leftOffset;
      barPosition.value.y = mouseY.value + topOffset;
      return;
    }
    const { x, y } = getTextCursorXY();
    if (x > 0 && y > 0) {
      barPosition.value.x = x + leftOffset;
      barPosition.value.y = y + topOffset;
    }
  }

  function updateSuggestionBarPos() {
    const leftOffset = 5;
    const topOffset = 20;
    const { x, y } = getTextCursorXY();
    if (x > 0 && y > 0) {
      barSuggestionPosition.value.x = x + leftOffset;
      barSuggestionPosition.value.y = y + topOffset;
    }
  }

  function onMouseUp() {
    if (!isEditableElement.value) return;
    if (selectedText.value.length > 1) {
      updateBarPos(true);
      showBar();
    }
  }

  function hideAllBars() {
    hideSuggestionBar();
    hideBar();
  }

  function onMouseDown() {
    hideBar();
  }

  function abortFetch() {
    if (controller) controller.abort();
  }

  function onInput() {
    if (suggestionIsLoading.value === true) abortFetch();
    if (!isEditableElement.value === true || !activeElement.value) return;
    const text = activeElement.value?.innerText?.trim() || '';
    hideAllBars();
    if (text.length === 0) return;
    updateSuggestionBarPos();
    fetchData(text);
  }

  function onEscape() {
    abortFetch();
    hideAllBars();
  }

  function setCursorToEnd(currentNode: Node) {
    if (!currentNode) return;
    const newTextLength = currentNode.textContent?.length || 0;
    ranges.value[0].setStart(currentNode, newTextLength);
  }

  function getAnchorNode(selection: Selection | null) {
    if (!selection) {
      throw new Error('selection is undefined');
    }
    const anchorNode = selection.anchorNode;
    if (!anchorNode) {
      throw new Error('anchorNode is undefined');
    }
    return anchorNode;
  }

  function acceptWord() {
    if (isEditableElement.value !== true) return;
    const currentNode = getAnchorNode(selection.value);
    // split words
    const words = suggestionText.value.split(' ');
    // add first word to new text
    currentNode.textContent += words[0];
    // add html space &nsbp; to current node
    currentNode.textContent += '\u00A0';
    // remove first word from result text
    words.shift();
    // join remaining words
    suggestionText.value = words.join(' ');
    // check if there are remaining words
    if (words.length === 0) {
      hideSuggestionBar();
    }
    // set cursor to end of current node
    setCursorToEnd(currentNode);
  }

  function acceptSentence() {
    if (isEditableElement.value !== true) return;
    const currentNode = getAnchorNode(selection.value);
    // append result text to current node
    currentNode.textContent += suggestionText.value;
    // add html space &nsbp; to current node
    currentNode.textContent += '\u00A0';
    // reset result text
    suggestionText.value = '';
    // set cursor to end of current node
    setCursorToEnd(currentNode);
    hideSuggestionBar();
  }

  function onKeyDown(event: KeyboardEvent) {
    if (anyBarVisible.value !== true) return;

    // if escape
    if (event.key === 'Escape') {
      event.preventDefault();
      onEscape();
    }
    // if cmd/strg+arrowright
    if ((event.ctrlKey || event.metaKey) && event.key === 'ArrowRight') {
      event.preventDefault();
      acceptWord();
    }
    // if tab
    if (event.key === 'Tab') {
      event.preventDefault();
      acceptSentence();
    }
  }

  function onButtonClick(event: string) {
    console.log('onButtonClick', event);
  }

  watch(activeElement, (val, oldVal) => {
    if (oldVal !== val) {
      if (oldVal) {
        removeActiveClass(oldVal);
      }
    }
    if (activeElement.value && isEditableElement.value === true) {
      addActiveClass(activeElement.value);
    }
  });

  onMounted(() => {
    useEventListener(activeElement, 'mousedown', onMouseDown);
    useEventListener(activeElement, 'mouseup', onMouseUp);
    useEventListener(activeElement, 'input', onInput);
    useEventListener(activeElement, 'keydown', onKeyDown);
  });
</script>

<template>
  <main id="svenson-plugin-app" class="text-slate-900">
    <BarSuggestion
      v-if="barSuggestionVisible"
      :pos-x="barSuggestionPosition.x"
      :pos-y="barSuggestionPosition.y"
      :is-loading="suggestionIsLoading"
      :suggest-text="suggestionText"
    />
    <BarContainer
      v-if="barVisible"
      :pos-x="barPosition.x"
      :pos-y="barPosition.y"
      :selected-text="selectedText"
      @close="() => hideBar()"
      @clicked="(event) => onButtonClick(event)"
    />
    <SlideOverContainer />
  </main>
</template>

<style>
  .svenson-plugin-text-autocomplete {
    @apply text-slate-500;
  }
  .svenson-plugin-active {
    position: relative;
  }
</style>
