<script setup lang="ts">
  import ChatCommandBox from '../chat/ChatCommandBox.vue';
  import { SendIcon } from 'lucide-vue-next';

  let controller: AbortController | null = null;

  const { fetchChatCompletion } = useFetch();
  const { getIterable } = useStreamResponse();

  const chatMessages = ref([
    { role: 'assistant', content: 'Hi, how can I help you?' },
  ]);
  const isLoading = ref(false);
  const chatInput = ref('');
  const formRef = ref<HTMLFormElement | null>(null);
  const chatContainerRef = ref<HTMLDivElement | null>(null);

  const appendClientMessage = (content: string) => {
    chatMessages.value.push({ role: 'user', content });
  };

  const appendAssistantMessage = (content: string) => {
    chatMessages.value.push({ role: 'assistant', content });
    return chatMessages.value.length;
  };

  const appendAssistantMessageChunk = (index: number, content: string) => {
    chatMessages.value[index].content += content;
  };

  const onSubmit = async () => {
    appendClientMessage(chatInput.value);
    chatInput.value = '';
    isLoading.value = true;

    controller = new AbortController();
    const signal = controller.signal;

    const res = await fetchChatCompletion(chatMessages.value, signal);
    if (res instanceof ReadableStream) {
      const arrayLength = appendAssistantMessage('') ?? 2;
      isLoading.value = false;

      for await (const result of getIterable(res)) {
        appendAssistantMessageChunk(
          arrayLength - 1,
          result.choices[0].delta.content ?? '',
        );
      }
    }
  };

  const clearChat = () => {
    chatMessages.value = [
      { role: 'assistant', content: 'Hi, how can I help you?' },
    ];
  };

  const scrollBottom = () => {
    nextTick(() => {
      chatContainerRef.value?.scrollTo({
        top: chatContainerRef.value.scrollHeight,
        behavior: 'smooth',
      });
    });
  };

  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      if (mutation.type === 'childList') {
        scrollBottom();
      }
    });
  });

  const observeChatContainer = () => {
    if (!chatContainerRef.value) return;
    observer.observe(chatContainerRef.value, {
      childList: true,
      subtree: true,
    });
  };

  const unobserveChatContainer = () => {
    if (!chatContainerRef.value) return;
    observer.disconnect();
  };

  const init = () => {
    // wait for next tick
    nextTick(() => {
      observeChatContainer();
    });
  };

  onMounted(() => {
    init();
  });

  onBeforeUnmount(() => {
    unobserveChatContainer();
  });
</script>

<template>
  <div class="flex h-full w-full flex-col text-sm">
    <div class="flex h-full flex-col space-y-3 pt-3">
      <!-- chat header -->
      <div class="flex hidden h-10 items-center justify-between">
        <div class="flex items-center space-x-2">
          <p class="font-semibold">Svenson Chat</p>
        </div>
        <div
          class="flex h-6 w-6 cursor-pointer items-center justify-center rounded-sm p-1 text-slate-400 hover:bg-gray-200"
        >
          <button class="h-full w-full" @click="clearChat()">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              class="h-full w-full"
            >
              <path
                fill="currentColor"
                d="m10 12.6l.7.7l1.6-1.6l1.6 1.6l.8-.7L13 11l1.7-1.6l-.8-.8l-1.6 1.7l-1.6-1.7l-.7.8l1.6 1.6l-1.6 1.6zM1 4h14V3H1v1zm0 3h14V6H1v1zm8 2.5V9H1v1h8v-.5zM9 13v-1H1v1h8z"
              />
            </svg>
          </button>
        </div>
      </div>
      <!-- chat messages -->
      <div
        id="chatMessages"
        ref="chatContainerRef"
        class="space-y-3 overflow-y-scroll"
        style="height: 100dvh"
      >
        <div
          v-for="(message, index) in chatMessages"
          :key="index"
          class="space-y-2 border-b border-neutral-200 pb-4"
        >
          <span v-if="message.role == 'user'" class="font-semibold">Me</span>
          <span v-else class="font-semibold">Svenson</span>
          <p>{{ message.content }}</p>
        </div>
        <div v-if="chatMessages.length < 2" class="pt-3 text-slate-400">
          I'm powered by AI, so surprises and mistakes are possible. Make sure
          to verify any generated suggestion, and share feedback so that we can
          learn and improve.
        </div>
        <div v-if="isLoading" class="animate-pulse space-y-2">
          <span class="font-semibold">Svenson</span>
          <p>...</p>
        </div>
      </div>
      <!-- chat input -->
      <div class="relative h-12">
        <ChatCommandBox v-model="chatInput" @submit="onSubmit" />
        <form ref="formRef" @submit.prevent="onSubmit">
          <input
            v-model="chatInput"
            type="text"
            class="h-12 w-full rounded-lg bg-neutral-100 pl-4 pr-10 text-sm text-slate-800"
            placeholder="Ask Svenson or type '/' for commands"
          />
          <div class="absolute right-0 top-0">
            <button
              class="group h-12 w-12 p-2"
              :disabled="isLoading || !chatInput"
            >
              <div
                class="flex h-full w-full shrink-0 items-center justify-center rounded-lg text-slate-800 hover:bg-neutral-200 group-disabled:bg-transparent group-disabled:text-slate-400"
              >
                <SendIcon class="h-4 w-4 text-purple-800" />
              </div>
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>
