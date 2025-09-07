import { useConfigStore } from './../stores/config-store';
import { ofetch } from 'ofetch';

export default function useFetch() {
  const config = useConfigStore();

  async function fetchSuggestion(input: string, signal: AbortSignal) {
    console.log('[fetch input]', JSON.stringify(input));

    const headers = {
      Authorization:
        config.settings.useMistral === true
          ? `Bearer ${import.meta.env.VITE_HF_TOKEN}`
          : `Bearer ${import.meta.env.VITE_OPENAI_TOKEN}`,
    };
    const url =
      config.settings.useMistral === true
        ? 'https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.1'
        : 'https://api.openai.com/v1/completions';

    const body_openai = {
      model: 'gpt-3.5-turbo-instruct',
      prompt: `This is a conversation between a Requirements Engineer and a Client. You are the Requirements Engineer. The Client will provide you with the beginning of a sentence and your task is to complete the sentence. Do not repeat the already known part of the sentence. Do not repeat the beginning of the sentence. If you are unsure or dont know how to answer respond with an empty message like so: .\nClient: ${input}\n\nRequirements Engineer:`,
      temperature: 0.7,
    };

    const body_mistral = {
      inputs: `This is a conversation between a Requirements Engineer and a Client. You are the Requirements Engineer. The Client will provide you with the beginning of a sentence and your task is to complete the sentence. Do not repeat the already known part of the sentence. Do not repeat the beginning of the sentence. If you are unsure or dont know how to answer respond with an empty message like so: .\nClient: ${input}\n\nRequirements Engineer:`,
      parameters: {
        temperature: 0.7,
        return_full_text: false,
      },
    };

    const response = await ofetch(url, {
      signal,
      method: 'POST',
      headers,
      retry: 3,
      retryDelay: 500, // ms
      timeout: 3000, // 3s
      body: JSON.stringify(
        config.settings.useMistral === true ? body_mistral : body_openai,
      ),
      async onRequestError({ request, options, error }) {
        options.retry = 0;
        // Log error
        console.log('[fetch request error]', request, error);
      },
      async onResponseError({ request, response, options }) {
        options.retry = 0;
        // Log error
        console.log(
          '[fetch response error]',
          request,
          response.status,
          response.body,
        );
      },
    });

    if (config.settings.useMistral === true) {
      return response[0].generated_text.trim() as string;
    }
    return response.choices[0].text.trim() as string;
  }

  async function fetchChatCompletion(messages: any, signal: AbortSignal) {
    console.log('[fetch chat completion]', JSON.stringify(messages));

    const headers = {
      Authorization: `Bearer ${import.meta.env.VITE_OPENAI_TOKEN}`,
    };

    const systemMessage = {
      role: 'system',
      content:
        'You are a friendly, helpful and highly experienced Requirements Engineer. Your task is to help the Client to specify the requirements.',
    };

    const url = 'https://api.openai.com/v1/chat/completions';

    const response = await ofetch(url, {
      signal,
      method: 'POST',
      headers,
      retry: 0,
      retryDelay: 500, // ms
      timeout: 3000, // 3s
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [systemMessage, ...messages],
        stream: true,
      }),
      responseType: 'stream',
    });

    return response;
  }

  return { fetchSuggestion, fetchChatCompletion };
}
