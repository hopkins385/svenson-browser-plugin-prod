import browser from 'webextension-polyfill';

console.log('Hello from the background!');

// function for sending current tab url to content script
const sendUrl = async () => {
  const tabs = await browser.tabs.query({ active: true, currentWindow: true });
  const tab = tabs[0];
  if (!tab?.id) {
    throw new Error('No active tab-id found');
  }
  browser.tabs.sendMessage(tab.id, { url: tab.url });
};

browser.runtime.onInstalled.addListener((details) => {
  console.log('Extension installed:', details);
});

browser.runtime.onMessage.addListener((message) => {
  console.log('Message received:', message);

  if (message.command === 'sendUrl') {
    sendUrl();
  }
});
