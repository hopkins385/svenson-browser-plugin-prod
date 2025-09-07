export const useChatBarStore = defineStore({
  id: 'useChatBarStore',
  state: () => ({
    chatBarOpen: false,
    showCommandBox: false,
    commands: ['/review', '/help', '/settings', '/clear'],
    commandIndex: 0,
  }),
  getters: {
    //
  },
  actions: {
    toggleChatBar() {
      this.chatBarOpen = !this.chatBarOpen;
    },
    toggleCommandBox() {
      this.showCommandBox = !this.showCommandBox;
    },
    setShowCommandBox(value: boolean) {
      this.showCommandBox = value;
    },
    evalShowCommandBox(value: string) {
      if (!value) {
        this.setShowCommandBox(false);
        return;
      }
      // if value exactly matches a command, don't show command box
      if (
        this.commands.some((trigger) => trigger === value) ||
        value.length === 0
      ) {
        this.setShowCommandBox(false);
      } else if (
        this.commands.some((trigger) => trigger.startsWith(value)) &&
        value.length > 0
      ) {
        this.setShowCommandBox(true);
        this.commandIndex = this.commands.findIndex((trigger) =>
          trigger.startsWith(value),
        );
      }
    },
    decrementCommandIndex() {
      if (this.commandIndex <= 0) {
        this.commandIndex = 0;
        return;
      }
      this.commandIndex--;
    },
    incrementCommandIndex() {
      if (this.commandIndex >= this.commands.length - 1) {
        this.commandIndex = this.commands.length - 1;
        return;
      }
      this.commandIndex++;
    },
  },
});
