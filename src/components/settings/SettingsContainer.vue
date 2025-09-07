<script setup lang="ts">
  const config = useConfigStore();
</script>

<template>
  <div
    class="h-full w-56 rounded-xl border border-slate-200 bg-white p-2 text-xs shadow-lg"
  >
    <div
      class="cursor-pointer whitespace-nowrap p-2"
      @click="config.toggleUseMistral()"
    >
      ChatGPT: {{ !config.settings.useMistral }}
    </div>
    <div
      class="cursor-pointer whitespace-nowrap p-2"
      @click="config.toggleCloseSlideoutOnClick()"
    >
      Auto Close: {{ config.settings.closeSlideoutOnClick }}
    </div>
    <div class="whitespace-nowrap p-2">
      Debounce:
      <input
        v-model="config.settings.debounceSuggestionTime"
        type="number"
        class="w-16 rounded-md border border-slate-200 p-1 text-xs"
      />
      ms
    </div>
  </div>
</template>
