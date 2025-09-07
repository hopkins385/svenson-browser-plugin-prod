// Css
import styles from './assets/css/main.css?inline';
// Pinia
import { createPinia } from 'pinia';
// App
import { createApp } from 'vue';
import App from './pages/App.vue';

const activeElement = useActiveElement();

function mountApp() {
  const shadowHost = document.createElement('use-svenson-plugin');
  shadowHost.id = 'USE_SVENSON_PLUGIN';
  const div = document.createElement('body');
  // add class
  div.classList.add('font-sans');
  div.classList.add('antialiased');
  document.body.insertAdjacentElement('afterend', shadowHost);
  const shadowRoot = shadowHost.attachShadow({ mode: 'open' });
  // add styles to shadow root
  const style = document.createElement('style');
  style.textContent = styles;
  shadowRoot.appendChild(style);
  // append the div to the shadow root
  shadowRoot.appendChild(div);
  // mount the app on the div
  createApp(App).use(createPinia()).mount(div);
}

// inject the app into the active element if it is contenteditable
const mountAppV2 = () => {
  const shadowHost = document.createElement('use-svenson-plugin');
  if (!activeElement.value) {
    console.log('activeElement.value is null');
    return;
  }
  // check if active element is contenteditable
  if (activeElement.value.isContentEditable !== true) {
    return;
  }

  shadowHost.id = 'USE_SVENSON_PLUGIN';
  const div = document.createElement('body');
  activeElement.value.appendChild(shadowHost);
  const shadowRoot = shadowHost.attachShadow({ mode: 'open' });
  // add styles to shadow root
  const style = document.createElement('style');
  style.textContent = styles;
  shadowRoot.appendChild(style);
  // append the div to the shadow root
  shadowRoot.appendChild(div);
  // mount the app on the div
  createApp(App).mount(div);
};

// wait for the content to be loaded
window.addEventListener('load', mountApp);
// remove the element when the extension is uninstalled
window.addEventListener('unload', () => {
  const shadowHost = document.getElementById('USE_SVENSON_PLUGIN');
  if (shadowHost) {
    shadowHost.remove();
  }
});

// watch(activeElement, (val, oldVal) => {
//   if (val === oldVal) {
//     return;
//   }
//   console.log('activeElement changed', val);
//   const shadowHost = document.getElementById('USE_SVENSON_PLUGIN');
//   if (shadowHost) {
//     shadowHost.remove();
//   }
//   mountAppV2();
// });

export {};
