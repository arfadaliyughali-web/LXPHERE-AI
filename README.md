# LXPHERE NEXUS AI

**A private, on-device AI assistant experiment by LXPHERE Technology.**

NEXUS uses the open-weight **Qwen2.5-0.5B-Instruct** language model, packaged for browser inference by the ONNX Community. The model generates answers on the user's own device through Transformers.js. NEXUS does not call OpenAI, Gemini, Anthropic, or another company's hosted AI inference API.

## How it works

- Transformers.js 3 loads the Qwen2.5 0.5B instruction model in the browser.
- Uses 4-bit quantized weights to reduce model size and memory use.
- Attempts WebGPU acceleration when the browser exposes WebGPU, then falls back to CPU/WASM.
- Model files are downloaded from Hugging Face model hosting and browser-cached. This is model distribution, not a hosted inference API.
- Prompts and generated answers are passed to the model locally in the browser.

## First launch

Open the GitHub Pages website in a modern browser and send a message. The first launch downloads model files and may take time and several hundred megabytes of data. Keep the tab open. Later launches may reuse the browser cache.

## Important limitations

- This is a small 0.5B-parameter model, not a frontier-scale AI. It can make mistakes and is weaker at complex reasoning, long documents and specialist tasks.
- CPU inference may be slow, especially on older phones. WebGPU support depends on the browser, operating system and graphics hardware.
- The model may fail to load on devices with insufficient free memory or storage. Close other tabs/apps and retry if that happens.
- Initial download requires internet access. Offline use depends on the browser retaining all model and runtime files in its cache.
- Chat history, tasks and notes are stored in browser localStorage and do not sync across devices.\n- NEXUS can retrieve relevant saved notes and open tasks from this local browser storage and include them as context in its model prompt. This is retrieval from user notes, not model training or permanent model memory.
- This is not yet a model trained from scratch by LXPHERE. It is an open-weight model integrated into the LXPHERE NEXUS application.

## Stack

- HTML, CSS and JavaScript
- Transformers.js 3
- Qwen2.5-0.5B-Instruct (ONNX, 4-bit)
- WebGPU where available; CPU/WASM fallback
- Browser cache and localStorage

## Future development

1. Benchmark performance on supported Android and desktop devices.
2. Add explicit model download controls and better progress reporting.
3. Add local document reading and retrieval.
4. Build an LXPHERE-owned training dataset and evaluate fine-tuning options.
5. Explore larger local models only where device hardware can support them.

**Built by LXPHERE Technology.**
