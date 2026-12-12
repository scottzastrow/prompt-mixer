# Prompt Mixer

Prompt Mixer lets you start with a raw prompt, toggle Context, Role, and Constraints, inspect the live assembled prompt, and generate a real AI response. Change one input and generate again to see the effect. The app does not use user accounts, but successful prompts and AI responses are logged for experiment history.
**Live site:** https://promptmixer.vergotek.com

## Run locally

Requires Node.js 20 or newer and an OpenAI API key with API billing enabled. API usage is billed separately from ChatGPT.

In a PowerShell terminal in this repository:

```powershell
npm ci
$env:OPENAI_API_KEY = 'your-key-here'
npm start
```

Open http://127.0.0.1:8081. Generate and Follow-up default to `gpt-6.1-terra`. Set `OPENAI_MODEL` to use another supported model. The retired `gpt-5-mini` alias and its 2025-08-07 snapshot both resolve to Terra. Remove the key from your shell when finished (`Remove-Item Env:OPENAI_API_KEY`). Never enter a key in browser code, Copilot Chat, screenshots, or Git. `python -m http.server` only serves the old static UI; it cannot generate AI responses.

Run `npm test` for a local server check with a simulated OpenAI response. With the server running, `node scripts/verify-ai.mjs` sends two small billable requests to the local app. It checks that Generate answers 42 and Follow-up doubles that answer to 84. These requests count toward the normal limits and successful answers are logged.

## Deployment

The deployment procedure for `promptmixer.vergotek.com` is in [DEPLOY.md](DEPLOY.md). The public site uses server-side generation limits of 100 requests/minute/IP, 200 requests/UTC day/IP, and 1,000 requests/UTC day site-wide. Counts survive restarts in a private file. The live preview remains available after a generation limit. These limits reduce accidental or automated usage but do not identify individual people or guarantee a spending cap. Keep the key in a private service environment file on the host.

## Scope

The original Homework 2 specification and mockup remain as submitted. [SPEC.md](SPEC.md) tracks the subsequent online iteration with AI output.

## Credits

- **Project:** Prompt Mixer
- **Author:** Scott Zastrow
- **Course:** SEIS 606 — University of St. Thomas

This project was developed with AI assistance from ChatGPT/Codex (OpenAI) and GitHub Copilot. Third-party components and fonts are credited in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## License

Prompt Mixer is licensed under the [MIT License](LICENSE). Copyright (c) 2026 Scott Zastrow.
