# LXPHERE NEXUS AI

**A private, on-device AI experiment by LXPHERE Technology.**

NEXUS runs a small open-weight language model directly in the user's browser. It does not call OpenAI, Anthropic, Google Gemini, or another company's inference API. Model files are downloaded from the public Hugging Face model repository through the browser and cached by the browser; generation runs locally using Transformers.js.

## Run it

Enable GitHub Pages for this repository (main branch, root folder), then open the published site in a modern browser.

On first use, the browser downloads the quantized **SmolLM2-360M-Instruct** model. This is a substantial download (hundreds of MB depending on the quantization files). Keep the tab open and use a stable connection. Later visits may reuse the browser cache.

## Privacy and limitations

- Prompts and generated responses are processed in the browser on the user's device.
- No company AI inference API key is required.
- The model files are fetched from Hugging Face's public model hosting; this is model distribution, not an inference API.
- Browser chat history, tasks and notes remain in localStorage on that device.
- The small model is not comparable to large cloud AI systems. It can make mistakes, struggle with complex reasoning, and may be slow or fail on low-memory phones.
- First-time model download needs internet access. After the files are cached, inference can run offline if the browser retains the files.
- This is an early local-inference release, not a trained LXPHERE foundation model.

## Stack

- HTML, CSS and JavaScript
- Transformers.js
- SmolLM2-360M-Instruct (quantized)
- Browser Cache API / localStorage

## Roadmap

1. Test performance on low-memory Android devices and add a model-size selector.
2. Improve offline caching and download progress.
3. Add local document context and safer prompt handling.
4. Explore training or fine-tuning an LXPHERE-owned model when suitable data and compute resources are available.

**Built by LXPHERE Technology.**
