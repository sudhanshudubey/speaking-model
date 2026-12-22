# Who is speaking?

Teach a glass orb two or more voices, then let it guess who is talking. It runs entirely in the browser: no server, and no recording ever leaves your device.

## How it works

1. You record about 8 seconds per person.
2. [WavLM](https://huggingface.co/microsoft/wavlm-base-plus-sv), fine-tuned for speaker verification, turns each recording into 512 numbers. It runs in a web worker with [Transformers.js](https://github.com/huggingface/transformers.js), using a [browser version of the model](https://huggingface.co/Xenova/wavlm-base-plus-sv) (about 100 MB, downloaded once).
3. A new recording is compared with every voice it knows, and the closest one wins.

## Where it comes from

A deep learning course project at emlyon: recognising 35 classmates from 5 short recordings each. The model with 100% accuracy fell to 28% on a simulated new microphone. A pretrained speaker model with more varied training data reached 86%. The classmates' recordings are private and not part of this repository.

## Limits

- It always picks someone, even for a stranger.
- It works best with two to five clearly different voices. It is a demo, not a security tool.

## Run it locally

```bash
python -m http.server 8700
```

Then open http://localhost:8700. Opening `index.html` directly does not work, because browsers block workers there.

Made by Sudhanshu Dubey with AI-assisted coding. Fonts: Unbounded and Onest.
