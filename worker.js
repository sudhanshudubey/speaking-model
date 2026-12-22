// Turns a recording into a voice vector. Everything happens in the visitor's browser.
import { AutoProcessor, WavLMForXVector, env } from "https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2";

const MODEL = "Xenova/wavlm-base-plus-sv";              // WavLM Base+ fine-tuned for speaker verification, 102 MB version
env.allowLocalModels = false;
if (self.crossOriginIsolated) env.backends.onnx.wasm.numThreads = Math.max(1, Math.min(8, navigator.hardwareConcurrency - 2));
let loading = null;

function load() {
  loading ??= Promise.all([
    AutoProcessor.from_pretrained(MODEL),
    WavLMForXVector.from_pretrained(MODEL, { dtype: "q8", device: "wasm", progress_callback: p => {
      if (p.status === "progress" && p.file.endsWith(".onnx")) postMessage({ type: "progress", loaded: p.loaded, total: p.total });
    } }),
  ]).then(parts => { postMessage({ type: "ready" }); return parts; }).catch(err => { loading = null; throw err; });
  return loading;
}

onmessage = async ({ data }) => {
  try {
    const [processor, model] = await load();
    if (data.type !== "embed") return;
    const { embeddings } = await model(await processor(data.audio));
    postMessage({ type: "vector", id: data.id, vector: Float32Array.from(embeddings.data) });
  } catch (err) {
    console.error(err);
    if (data.type === "embed") postMessage({ type: "error", id: data.id, message: String(err) });
  }
};
