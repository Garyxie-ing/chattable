# ChatTable

![ChatTable — Put AIs at the table. Leave with a result.](docs/social-preview.png)

> **Seat GPT, DeepSeek, and Claude at the same table — and leave the meeting with a result.**

ChatTable is an open-source multi-AI group chat tool: you and several AIs sit at the same table, talk to each other, debate, vote, and leave with a written conclusion.

**Try it online (no install, no API key): https://garyxie-ing.github.io/chattable/** — turn on demo mode and play right away.

[![Up For Grabs](https://img.shields.io/badge/Up%20For%20Grabs-good%20first%20issues-brightgreen)](https://up-for-grabs.net/) [![OSSDrop](https://img.shields.io/badge/OSSDrop-listed-blue)](https://ossdrop.com) [![AI-Catalog](https://img.shields.io/badge/AI--Catalog-listed-purple)](https://github.com/mehmetkahya0/AI-Catalog) [![awesome-ai](https://img.shields.io/badge/awesome--ai-listed-orange)](https://github.com/LinuxSuRen/awesome-ai) [![awesome-ai-agents](https://img.shields.io/badge/awesome--ai--agents-listed-teal)](https://github.com/slavakurilyak/awesome-ai-agents) [![carrot](https://img.shields.io/badge/carrot-listed-red)](https://github.com/xx025/carrot) [![Ignlab Launch](https://launch.ignlab.net/badge.php?slug=chattable)](https://launch.ignlab.net/t/chattable) [![linktre-tools](https://img.shields.io/badge/linktre--tools-listed-pink)](https://github.com/PennyJoly/linktre-tools) [![Listed in AIP](https://tpecka180.github.io/awesome-indie-projects/badges/1474474739.svg)](https://tpecka180.github.io/awesome-indie-projects/projects/1474474739/) [![every-chatgpt-gui](https://img.shields.io/badge/every--chatgpt--gui-listed-lightgrey)](https://github.com/billmei/every-chatgpt-gui) [![Listed in ToolIndex](https://toolindex.org/badges/toolindex.svg)](https://toolindex.org/) Want to contribute? Start with a [good first issue](https://github.com/Garyxie-ing/chattable/labels/good%20first%20issue) — see [CONTRIBUTING.md](CONTRIBUTING.md).

For the Chinese version, see [README.md](README.md). For the full user manual, see [docs/user-guide.en.md](docs/user-guide.en.md).

![ChatTable in Compare mode, with three demo replies to one message](docs/demo-placeholder.png)

## In 30 seconds

| Question | What ChatTable does |
|---|---|
| Who sits at the table? | You decide: change the model, the persona, or the willingness to speak |
| How do they talk? | Free chat, compare, and debate modes. Anyone can speak up, stay silent, or jump in |
| What do you get at the end? | Debate mode ends with a chair summary. Any session exports to Markdown in one click |
| What does it cost? | Every reply shows estimated tokens and cost. Today’s total is always visible |
| Can I try it with no key? | Yes. Turn on demo mode and play with no key at all |

## Quick start: Fork → add 1 key → deploy

**Step 1: Fork**

Click Fork in the top-right corner to fork this repository to your own account.

**Step 2: Deploy (pick one, one click)**

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Garyxie-ing/chattable)
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/Garyxie-ing/chattable)

> The buttons above clone this repository into your own Vercel / Netlify account — no address to change. To deploy your fork instead, import your fork in Vercel / Netlify. Cloudflare Pages has no official one-click button. In the Cloudflare dashboard, choose “Connect to Git”, import your fork, set the build command to `npm run build` and the output directory to `dist`.

**Step 3: Run locally (or just play locally)**

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

**Step 4: Add 1 key (only the provider you want to use)**

Open the app, click “Edit” on any seat, pick DeepSeek from the provider list, paste your key, and save. Your key lives only in your browser and is sent only to DeepSeek. It is never uploaded anywhere.

Do not want to add a key? Turn on “Demo mode (no key needed)” in the top-right corner and try the app with no key.

## Can the AIs at the table be customized? Yes — that is the core of this project

Yes, on four levels.

**1. Change the model**

Every seat can pick a provider and a model: DeepSeek, Qwen, GLM, Kimi, Doubao, OpenAI, Gemini, local Ollama models, OpenRouter, plus “Custom provider” — any OpenAI-compatible API works by filling in the base URL and model ID.

**2. Change the persona**

Every seat has its own persona prompt, temperature, top-p, willingness to speak, and keywords. Click “Edit” to change any of them.

**3. Add a custom AI (three steps)**

1. Click “Add an AI” on the left.
2. Pick a provider (or “Custom provider” and fill in the base URL and model ID), then fill in the name, persona, and key.
3. Click Save. The new AI is seated at the table.

**4. Add a role (for everyone)**

Roles are files, not code. Adding a role takes two new files and no code changes:

- `roles/en/your-role.md`
- `roles/zh/your-role.md`

Copy the format of the existing 21 roles: frontmatter with the name, provider, model, temperature, and willingness, followed by the persona prompt. After your pull request is merged, the role appears in the role library on the next build.

## Three modes

- **Free chat**: anyone can speak. An @mention always gets a reply; otherwise each AI decides by its willingness to speak, and is more likely to reply when its keywords appear in the message.
- **Compare**: every seated AI answers the same question at once, so you can compare side by side.
- **Debate**: pro and con sides take turns, and the first speaker closes with a chair summary: consensus first, then disagreements, then next steps.

Other features: mute a seat, duplicate a seat, remove a seat, @mention a seat, and export the transcript as Markdown.

## How cost works

- Every AI reply shows estimated tokens and cost underneath.
- The top bar shows today’s total cost and token count.
- Costs are estimates, not bills: roughly 1 token per Chinese character and 1 token per 4 English characters. When a provider returns real usage, the real numbers win.
- The price table lives in `src/data/pricing.ts`. Prices are approximate and change over time; check each provider’s official site, and edit the table to update them.

## Demo mode

Turn on “Demo mode (no key needed)” in the top-right corner to try the app with no key at all. Replies are persona-flavoured demo content, clearly labelled, and never presented as real model output. Use this mode for screenshots, demo GIFs, and showing the app to others.

## Deploy

- **Vercel**: click the deploy button above, or import the repository with build command `npm run build` and output directory `dist`.
- **Netlify**: click the deploy button above, or use the `netlify.toml` in this repository.
- **Cloudflare Pages**: import the repository with build command `npm run build` and output directory `dist`.
- **Docker**: run `docker compose up -d`, then open `http://localhost:8080`.

This is a pure frontend app with no server of its own. Deployment only hosts static files, so there is no server cost.

## Sync to Gitee

The workflow `.github/workflows/sync-gitee.yml` syncs the repository to Gitee on every push to `main`.

1. Create an empty repository with the same name on Gitee.
2. Generate a personal access token in your Gitee settings (repository read/write permission is enough).
3. In your GitHub repository, go to Settings → Secrets and variables → Actions and add two secrets:
   - `GITEE_TOKEN`: the token you just generated
   - `GITEE_REPO`: your Gitee repository address, for example `https://gitee.com/your-username/chattable.git`
4. The next push to `main` syncs automatically. The token lives only in Secrets, never in code.

## Tech stack

TypeScript + React + Vite, pure frontend. Only official APIs are called; there is no web scraping. MIT license.

## Contributing

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) for how to contribute. The easiest first contributions:

- Add a role: add two role files (one English, one Chinese)
- Add a provider: add one preset line
- Add a meeting mode: follow the debate mode implementation
## Roadmap

What is next (each item is tracked as an issue — claim one by commenting on it first, so no work is duplicated):

- Smoother chatting: role-library search, message timestamps, message delete, retry on failed AI replies
- More ways to play: new meeting modes, role packs, pluggable providers
- Desktop app: packaged with Tauri, see the `desktop` branch

Have a new direction in mind? Open an issue to discuss it.

## FAQ

**Do I have to add a key?**
No. Start in demo mode. Add a key only when you want real model replies, and only for the provider you want to use.

**Is my key safe?**
Your key lives only in your browser’s localStorage and is sent only to the provider you chose. ChatTable has no server of its own, so it cannot receive your key.

**How do I use Claude?**
Claude’s native API is not OpenAI-compatible, so this project does not call it directly. Use OpenRouter (one key reaches dozens of models, including Claude), or fill in your own compatible gateway under “Custom provider”.

**Why did an AI stay silent this time?**
In free chat, an AI that was not @mentioned decides by its willingness to speak. To make it always reply, @mention it, raise its willingness, or switch to compare mode.

## License

MIT. See [LICENSE](LICENSE).
