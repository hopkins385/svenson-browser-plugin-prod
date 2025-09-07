<script setup lang="ts">
  import { Wand2Icon, Loader2Icon } from 'lucide-vue-next';

  defineEmits<{
    close: [value: boolean];
    clicked: [value: string];
  }>();

  defineProps<{
    posX: number;
    posY: number;
    suggestText: string;
    isLoading: boolean;
  }>();
</script>

<template>
  <div
    class="absolute z-10 rounded-lg border bg-white p-1 text-slate-900 shadow-lg"
    :style="{
      left: posX + 'px',
      top: posY + 'px',
    }"
  >
    <div class="flex flex-row items-center rounded-lg bg-white p-1 text-sm">
      <div v-if="isLoading" class="animate-spin p-2">
        <Loader2Icon class="h-4 w-4 text-purple-600" />
      </div>
      <div v-else class="p-2">
        <Wand2Icon class="h-4 w-4 text-purple-600" />
      </div>
      <div v-if="!isLoading" class="p-2 text-sm text-slate-800">
        {{ suggestText }}
      </div>
    </div>
  </div>
</template>
