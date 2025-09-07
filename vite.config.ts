import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import webExtension, { readJsonFile } from 'vite-plugin-web-extension';
import AutoImport from 'unplugin-auto-import/vite';

function generateManifest() {
  const manifest = readJsonFile('src/manifest.json');
  const pkg = readJsonFile('package.json');
  return {
    name: pkg.name,
    description: pkg.description,
    version: pkg.version,
    ...manifest,
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  build: {
    emptyOutDir: true,
  },
  plugins: [
    vue(),
    webExtension({
      manifest: generateManifest,
      watchFilePaths: ['package.json', 'manifest.json'],
    }),
    AutoImport({
      dirs: ['./src/composables', './src/stores'],
      imports: [
        'vue',
        'pinia',
        {
          '@vueuse/core': [
            'useMouse',
            'onClickOutside',
            'useWindowSize',
            'useStorage',
            'usePreferredDark',
            'useActiveElement',
            'useTextSelection',
            'useClipboard',
            'useDebounceFn',
            'useEventListener',
            'useThrottleFn',
            'useBrowserLocation',
          ],
        },
      ],
      dts: './src/auto-imports.d.ts',
      eslintrc: {
        enabled: true,
        filepath: './.eslintrc-auto-import.json',
        globalsPropValue: true,
      },
    }),
  ],
});
