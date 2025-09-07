# Svenson AI Browser Plugin

> ⚠️ **SECURITY WARNING - FOR LOCAL TESTING ONLY** ⚠️
>
> **This browser extension embeds API keys directly into the build files via Vite environment variables.**
>
> **DO NOT use this extension in production or distribute the built extension files as they will contain exposed API keys that can be extracted by anyone.**
>
> This repository is provided for educational and local testing purposes only.

## 🚨 Important Security Notice

This project includes API keys that are bundled into the extension during the build process through Vite's `import.meta.env` system. This means:

- **API keys are visible in the built extension files**
- **Anyone with access to the extension can extract the keys**
- **This is NOT suitable for production use**
- **Only use for local development and testing**

## Description

AI-powered suggestions for your writing. This browser extension provides intelligent writing assistance using AI models from Hugging Face and OpenAI.

## Repository Status

**This repository is archived and no longer maintained.** It was open-sourced for educational purposes and to demonstrate browser extension development patterns.

## Features

- AI-powered writing suggestions
- Integration with Hugging Face and OpenAI APIs
- Vue.js-based popup interface
- Tailwind CSS styling
- TypeScript support

## Local Development Setup

**⚠️ Use only for local testing - never deploy or distribute**

1. Clone this repository
2. Install dependencies:

   ```bash
   yarn install
   ```

3. Copy the environment file and add your API keys:

   ```bash
   cp .env.example .env
   ```

4. Edit `.env` and add your API keys:

   ```bash
   VITE_HF_TOKEN=your_hugging_face_token_here
   VITE_OPENAI_TOKEN=your_openai_token_here
   ```

5. Build the extension:

   ```bash
   yarn build
   ```

6. Load the extension in your browser:
   - Open Chrome/Edge and go to `chrome://extensions/`
   - Enable "Developer mode"
   - Click "Load unpacked" and select the `dist` folder

## ⚠️ Security Reminders

- **Never commit your `.env` file with real API keys**
- **Never distribute the built extension files**
- **Rotate any API keys that may have been exposed**
- **This is for educational/testing purposes only**

## Technology Stack

- **Framework**: Vue.js 3 with Composition API
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Build Tool**: Vite
- **Extension API**: WebExtension API

## Project Structure

```
src/
├── background.ts          # Extension background script
├── content.ts            # Content script
├── popup.html           # Extension popup HTML
├── popup.ts             # Popup script entry point
├── components/          # Vue components
├── composables/         # Vue composables
├── pages/              # Vue pages
└── stores/             # Pinia stores
```

## API Usage

This extension uses:

- **Hugging Face API** - For AI model inference
- **OpenAI API** - For GPT-based suggestions

## License

MIT License - See [LICENSE](LICENSE) file for details.

## Disclaimer

This project is provided as-is for educational purposes. The authors are not responsible for any misuse of API keys or security vulnerabilities that may arise from using this code.
