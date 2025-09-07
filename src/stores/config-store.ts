import { useStorage } from '@vueuse/core';

const STORE_NAME = 'svensonConfig';

export const useConfigStore = defineStore({
  id: STORE_NAME,
  state: () => ({
    settings: useStorage(
      STORE_NAME,
      {
        debounceSuggestionTime: 300, // ms
        useMistral: false,
        closeSlideoutOnClick: false,
      },
      localStorage,
      {
        mergeDefaults: true, // <--- needed
      },
    ),
  }),
  getters: {
    //
  },
  actions: {
    updateSettings(partialSettings: any) {
      this.settings = {
        ...this.settings,
        ...partialSettings,
      };
    },
    toggleUseMistral() {
      this.settings.useMistral = !this.settings.useMistral;
    },
    toggleCloseSlideoutOnClick() {
      this.settings.closeSlideoutOnClick = !this.settings.closeSlideoutOnClick;
    },
  },
});
