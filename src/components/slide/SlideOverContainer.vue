<script setup lang="ts">
  import ChatBox from '../chat/ChatBox.vue';
  import SlideOverKnob from './SlideOverKnob.vue';
  import SettingsContainer from '../settings/SettingsContainer.vue';
  import {
    TransitionRoot as HeadlessTransitionRoot,
    TransitionChild as HeadlessTransitionChild,
  } from '@headlessui/vue';
  import { SettingsIcon } from 'lucide-vue-next';

  const config = useConfigStore();

  const showSlideOver = ref(false);
  const showSettings = ref(false);
  const slideOverContainerRef = ref<HTMLElement | null>(null);
  const settingsContainerRef = ref<HTMLElement | null>(null);

  const onMouseDownResize = (event: MouseEvent) => {
    const startX = event.pageX;
    const startWidth = slideOverContainerRef.value?.offsetWidth;
    if (!startWidth) return;
    slideOverContainerRef.value?.classList.add('moving');
    const onMouseMove = (event: MouseEvent) => {
      if (startWidth && slideOverContainerRef.value) {
        const newWidth = startWidth - (event.pageX - startX);
        if (newWidth < 200) return;
        slideOverContainerRef.value.style.width = `${newWidth}px`;
      }
    };
    const onMouseUp = () => {
      slideOverContainerRef.value?.classList.remove('moving');
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
  };

  onClickOutside(slideOverContainerRef, () => {
    if (config.settings.closeSlideoutOnClick === false) return;
    showSlideOver.value = false;
  });

  onClickOutside(settingsContainerRef, () => {
    showSettings.value = false;
  });
</script>

<template>
  <SlideOverKnob @clicked="showSlideOver = !showSlideOver" />
  <!-- Root -->
  <HeadlessTransitionRoot
    :show="showSlideOver"
    class="relative"
    style="z-index: 9999999"
    aria-labelledby="slide-over-root"
    role="dialog"
    aria-modal="true"
  >
    <!-- Panel -->
    <HeadlessTransitionChild
      class="pointer-events-none fixed inset-y-0 right-0 flex max-w-full bg-white/10 pl-10 backdrop-blur-xl"
      enter="transform transition ease-in-out duration-300 sm:duration-700"
      enter-from="translate-x-full"
      enter-to="translate-x-0"
      leave="transform transition ease-in-out duration-300 sm:duration-700"
      leave-from="translate-x-0"
      leave-to="translate-x-full"
    >
      <div
        ref="slideOverContainerRef"
        class="hover:outline-l pointer-events-auto relative w-[24rem]"
        enter="transform transition ease-in-out duration-300 sm:duration-700"
        enter-from="translate-x-full"
        enter-to="translate-x-0"
        leave="transform transition ease-in-out duration-300 sm:duration-700"
        leave-from="translate-x-0"
        leave-to="translate-x-full"
      >
        <div
          class="absolute left-0 top-0 z-40 h-full w-1 cursor-col-resize bg-transparent transition-colors duration-300 hover:bg-blue-500"
          @mousedown="(event) => onMouseDownResize(event)"
        ></div>
        <!--
            Close button, show/hide based on slide-over state.

            Entering: "ease-in-out duration-500"
              From: "opacity-0"
              To: "opacity-100"
            Leaving: "ease-in-out duration-500"
              From: "opacity-100"
              To: "opacity-0"
          -->
        <div class="absolute right-0 top-0 flex h-10 space-x-2 pr-2 pt-4">
          <div
            v-if="showSettings"
            ref="settingsContainerRef"
            class="absolute right-10 top-10 z-10"
          >
            <SettingsContainer />
          </div>
          <button
            class="flex h-6 w-6 items-center justify-center"
            @click="showSettings = !showSettings"
          >
            <SettingsIcon class="h-4 w-4 text-gray-500 hover:text-gray-800" />
          </button>
          <button
            type="button"
            class="relative rounded-md text-gray-500 hover:text-gray-800 focus:outline-none focus:ring-2 focus:ring-white"
            @click="showSlideOver = false"
          >
            <span class="absolute -inset-2.5"></span>
            <span class="sr-only">Close panel</span>
            <svg
              class="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <div
          class="flex h-full flex-col overflow-y-scroll bg-white py-6 shadow-xl"
        >
          <div class="px-4 sm:px-6">
            <h2
              id="slide-over-title"
              class="text-base font-semibold leading-6 text-gray-900"
            >
              Chat
            </h2>
          </div>
          <div class="relative max-h-full flex-1 px-4 pb-6 sm:px-6">
            <ChatBox />
          </div>
        </div>
      </div>
    </HeadlessTransitionChild>
  </HeadlessTransitionRoot>
</template>
