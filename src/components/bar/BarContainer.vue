<script setup lang="ts">
  import {
    XIcon,
    CheckCheckIcon,
    MoreHorizontalIcon,
    RepeatIcon,
  } from 'lucide-vue-next';

  const barRef = ref<HTMLElement | null>(null);

  defineEmits<{
    close: [value: boolean];
    clicked: [value: string];
  }>();

  defineProps<{
    posX: number;
    posY: number;
    selectedText: string;
  }>();

  const features = [
    {
      icon: CheckCheckIcon,
      text: 'Improve',
    },
    {
      icon: MoreHorizontalIcon,
      text: 'Extend',
    },
    {
      icon: RepeatIcon,
      text: 'Rephrase',
    },
  ];
</script>

<template>
  <div
    ref="barRef"
    class="absolute z-10 rounded-lg border bg-white p-1 text-slate-900 shadow-lg"
    :style="{
      left: posX + 'px',
      top: posY + 'px',
    }"
  >
    <div class="flex flex-row rounded-lg bg-white p-1 text-sm">
      <button
        v-for="(feature, index) in features"
        :key="index"
        type="button"
        class="flex items-center justify-center space-x-1 p-2"
        @click="$emit('clicked', feature.text)"
      >
        <component :is="feature.icon" class="h-4 w-4 text-purple-600" />
        <span>{{ feature.text }}</span>
      </button>

      <button class="group rounded-md p-2" @click="$emit('close', true)">
        <XIcon class="h-4 w-4 text-slate-400 group-hover:text-slate-600" />
      </button>
    </div>
  </div>
</template>
