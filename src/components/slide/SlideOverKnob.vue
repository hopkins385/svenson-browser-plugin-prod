<script setup lang="ts">
  import { SparklesIcon } from 'lucide-vue-next';

  defineEmits<{
    clicked: [value: boolean];
  }>();
</script>

<template>
  <div
    class="fixed right-0 top-1/2 z-50 flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-l-full border border-purple-200 bg-white shadow-lg"
    @click="$emit('clicked', true)"
  >
    <div class="flex items-center justify-center">
      <SparklesIcon class="stroke-1.5 h-4 w-4 text-purple-600" />
    </div>
  </div>
</template>
