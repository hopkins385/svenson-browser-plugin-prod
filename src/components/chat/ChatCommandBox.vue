<script setup lang="ts">
  const store = useChatBarStore();

  const commandBoxRef = ref<HTMLDivElement | null>(null);

  const props = defineProps<{
    modelValue: string;
  }>();

  const emits = defineEmits<{
    'update:modelValue': [value: string];
    enter: [value: boolean];
  }>();

  const onCommandClick = (command: string) => {
    emits('update:modelValue', command);
    store.setShowCommandBox(false);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowUp') {
      store.decrementCommandIndex();
    } else if (e.key === 'ArrowDown') {
      store.incrementCommandIndex();
    }
    // if enter apply
    else if (e.key === 'Enter') {
      if (store.commandIndex !== -1) {
        emits('update:modelValue', store.commands[store.commandIndex]);
        emits('enter', true);
        store.setShowCommandBox(false);
      }
    }
    // if key is escape
    else if (e.key === 'Escape') {
      store.setShowCommandBox(false);
    }
  };

  watch(
    () => props.modelValue,
    (value) => {
      store.evalShowCommandBox(value);
    },
  );

  watch(
    () => store.showCommandBox,
    (value) => {
      if (value) {
        addEventListener('keydown', onKeyDown);
      }
      if (!value) {
        removeEventListener('keydown', onKeyDown);
      }
    },
  );

  // onclick outside
  onClickOutside(commandBoxRef, () => {
    store.setShowCommandBox(false);
  });
</script>

<template>
  <div
    v-if="store.showCommandBox"
    ref="commandBoxRef"
    class="absolute bottom-12 h-40 w-40 rounded-md bg-white p-2 shadow-md"
  >
    <!-- settings list -->
    <ul>
      <li
        v-for="(command, index) in store.commands"
        :key="index"
        :class="{
          'bg-blue-100': store.commandIndex === index,
        }"
        class="cursor-pointer rounded-md p-1 transition-colors duration-300 hover:bg-blue-100"
        @click="onCommandClick(command)"
      >
        {{ command }}
      </li>
    </ul>
  </div>
</template>
