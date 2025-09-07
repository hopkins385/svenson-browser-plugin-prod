export default function useStreamResponse() {
  const decoder = new TextDecoder();
  let buffer = '';
  function getIterable(body: ReadableStream<Uint8Array>) {
    return {
      async *[Symbol.asyncIterator]() {
        if (body === null) {
          return;
        }
        const reader = body.getReader();
        try {
          while (true) {
            const { value, done } = await reader.read();
            if (done === true) {
              reader.cancel();
              return;
            }
            if (value) {
              buffer += decoder.decode(value);
              const chunks = buffer.split('\n\n');
              buffer = chunks.pop() || '';
              for (let chunk of chunks) {
                try {
                  chunk = chunk.replace(/^data: /, '').trim();
                  if (chunk == '' || chunk == ' ' || chunk == '[DONE]') {
                    continue;
                  }
                  yield JSON.parse(chunk);
                } catch (e) {
                  console.log('error ', e, 'value: ', chunk);
                  continue;
                }
              }
            }
          }
        } finally {
          reader.releaseLock();
        }
      },
    };
  }

  return {
    getIterable,
  };
}
