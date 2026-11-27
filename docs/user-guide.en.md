# ChatTable User Guide

> Applies to version 0.1.0 (web edition).
> Written for first-time users. No coding experience is needed.

## Chapter 1 What it is

ChatTable is a round table on the web. You and several AIs sit at the same table and chat: you send one message, and the AIs at the table answer together. Some add to each other, some disagree, and some stay silent.

It differs from an ordinary chat app in three ways:

1. You decide who sits at the table. Change the model, the persona, or the speaking style — all of it can be changed.
2. Chatting has three meeting modes, not just small talk: free chat, compare, and debate.
3. Meetings end with a result. A debate ends with a chair summary, and any session can be exported as a file.

ChatTable needs no sign-up and has no server of its own. Your key lives only in your browser and is sent only to the model provider you chose.

## Chapter 2 Get started in 3 minutes

On your first visit, follow these four steps. You will be playing within three minutes.

**Step 1: Look at the table**

When the page opens, the left side shows “AIs at the table”. Three seats are already filled by default: Blunt Programmer, Rational Analyst, and Warm Mentor. The middle is the chat area. In the top-right corner there is a demo mode switch.

**Step 2: Turn on demo mode**

The “Demo mode (no key needed)” switch in the top-right corner is on by default. With it on, you can try the app with no key at all. Replies are clearly labelled as demo content.

[Screenshot placeholder: the demo mode switch in the top-right corner, labelled “Demo mode (no key needed)”]

**Step 3: Send your first message**

Type a message in the input box in the middle, for example, “I want to learn cooking. What should I do first?” Then click Send. The AIs at the table will answer in turn: one gives steps, another warns about common mistakes.

[Screenshot placeholder: the input box, the Send button, and replies from three AIs, each with a different avatar colour]

**Step 4: Try an @mention**

Send another message starting with @ and a name, for example, “@Blunt Programmer what is wrong with this code?” The AI you named will always answer. The ones you did not name may or may not reply.

That is the three-minute start. To use real models, continue to Chapter 3. To keep playing, skip ahead to Chapter 4.

## Chapter 3 How to add a custom AI

Adding a custom AI takes three steps: pick a provider, fill in the details, and save. The example below adds DeepSeek. Other providers work the same way.

**Step 1: Click “Add an AI”**

At the top of “AIs at the table” on the left, click “Add an AI”. An editor will pop up.

[Screenshot placeholder: the position of the “Add an AI” button on the left]

**Step 2: Fill in five things**

1. Name: give this AI a name, for example, “Code Helper”.
2. Provider: pick DeepSeek from the list. If your provider is not listed, pick “Custom provider” and fill in the base URL and model ID.
3. Model: pick a model from the list, for example, deepseek-chat.
4. API key: paste your key. Your key lives only in your browser and is never uploaded anywhere.
5. Persona prompt: write one sentence saying who this AI is and how it should talk, for example, “You are a patient teacher. Speak slowly and use plenty of examples.”

You can also adjust three more things: creativity (higher means more wide-ranging answers), diversity (higher means more varied wording), and willingness to speak (higher means more likely to jump in).

[Screenshot placeholder: the name, provider, model, key, and persona fields in the editor]

**Step 3: Click Save**

Click “Save” and the new AI is seated at the table. Send a message to try it out. It will answer in the persona you wrote.

**How do I change an AI that is already seated?**

Click “Edit” on its card, change what you want, and save. “Duplicate” keeps a copy before you edit. “Remove” takes it off the table. “Mute” keeps it silent for this session.

**Where do I get a key?**

The editor shows the sign-up address for each provider: pick DeepSeek and it shows the platform address, pick Qwen and it shows the Bailian console, pick GLM and it shows the open platform. Signing up usually needs a phone number. After you get a key, paste it in. Fill in only the provider you want to use. You do not need a key for every provider.

## Chapter 4 How to use the three modes

Above the chat area there are three modes. Click one to switch.

### Free chat

The default mode. It works like a real group chat: anyone can speak, stay silent, or jump in.

- An @mentioned AI always replies.
- An AI that was not mentioned decides by its willingness to speak. You can drag the willingness slider on its seat card.
- When a message contains one of an AI’s keywords, that AI is more likely to reply. For example, Blunt Programmer has “code” among its keywords, so sending “this code does not run” makes it more likely to jump in.

Good for: casual chat, brainstorming, and open questions.

### Compare

Every seated AI answers the same question at once, so you can compare the answers side by side.

Good for: hearing several lines of thought on one question, and for choosing between approaches, wordings, or solutions.

### Debate

Pro and con sides take turns, and the first speaker closes with a chair summary: consensus first, then disagreements, then next steps.

Good for: decisions you are unsure about, such as “should I change jobs?” or “will this plan work?”

## Chapter 5 How to read the cost

ChatTable does the maths for you. First, one warning: everything shown here is an estimate, not a bill.

**How much did one reply cost?**

Under every AI reply there is a small line showing how many tokens it used and roughly how much it cost.

**How much have I spent today?**

Above the chat area there is a bar showing “Today’s total”: how much money and how many tokens so far today. It resets to zero each day.

**How is the estimate calculated?**

Roughly 1 token per Chinese character and 1 token per 4 English characters. When a provider returns real usage, the real numbers win.

**Are the prices accurate?**

Prices in the price table are approximate and change over time. Check each provider’s official site. To view or change the table, edit the file `src/data/pricing.ts` in the code.

**How can I spend less?**

- Use a cheap model for simple questions and switch to a stronger model only for hard ones. Each seat can use a different model.
- Mute seats you are not using. A muted seat generates no cost.
- Try things out in demo mode first, and only use real models once you know what to ask.

## Chapter 6 Demo mode

The “Demo mode (no key needed)” switch in the top-right corner lets you use the app with no key at all.

- Replies are persona-flavoured demo content, clearly labelled, and never presented as real model output.
- It is the right mode for a first try, for screenshots, for recording a demo GIF, and for showing the project to someone else.
- Turn demo mode off to use real models, which need a key. The switch remembers its state, so it stays as you left it next time you open the app.

## Chapter 7 The role library and custom roles

Below the seats on the left is the “Role library”, with 12 ready-made roles: Blunt Programmer, Rational Analyst, Devil’s Advocate, Warm Mentor, Product Manager, Witty Joker, Translator, Code Reviewer, Debate Opponent, Storyteller, Finance Steward, and Learning Coach.

Click “Seat this role” on a role to add an AI with that persona to the table. A role that is already seated shows “Seated”.

**How do I see the role library in another language?**

Switch the language in the top-right corner and the role library switches with it: switch to English and the roles are in English; switch back to Chinese and they are in Chinese. The English roles are not word-for-word translations of the Chinese ones. They were rewritten for English-speaking users.

**How do I add a role of my own?**

Roles are files, not code. Adding one takes two new files and no code changes:

1. Add a file under `roles/en/`, for example, `roles/en/foodie.md`.
2. Add the matching file under `roles/zh/`.
3. Copy the format of the existing role files: frontmatter with the name, provider, model, temperature, and willingness, followed by the persona prompt.

After your contribution is merged, the role appears in the library on the next build.

## Chapter 8 Deploy it on the web

ChatTable is a pure frontend app. Deployment only hosts static files. There is no server of its own and no server cost. Pick any of the three options below.

### Deploy to Vercel

1. Fork the repository to your own account.
2. Open Vercel, import the repository, and pick your fork.
3. Set the build command to `npm run build` and the output directory to `dist`, then deploy.
4. When deployment finishes, Vercel gives you a URL. Open it and the app is ready.

### Deploy to Cloudflare

1. Fork the repository to your own account.
2. Open the Cloudflare dashboard, go to Pages, and choose “Connect to Git”.
3. Import your fork, set the build command to `npm run build` and the output directory to `dist`.
4. Deploy, then open the URL Cloudflare gives you.

### Deploy with Docker

1. Download the repository to your server.
2. In the repository folder, run `docker compose up -d`.
3. Open `http://localhost:8080`. To change the port, edit the port number in `docker-compose.yml`.

### Sync to Gitee

The repository already includes a workflow that syncs to Gitee on every push to the main branch:

1. Create an empty repository with the same name on Gitee.
2. Generate a personal access token in your Gitee settings. Repository read/write permission is enough.
3. In your GitHub repository settings, go to Secrets and add `GITEE_TOKEN` (the token) and `GITEE_REPO` (your Gitee repository address).
4. The next push syncs automatically. The token lives only in Secrets, never in code.

### Desktop app (double-click installer)

Prefer not to use a browser? The desktop app has exactly the same features as the web version:

1. Open the repository's Releases page and download the installer for your system: `.msi` or `.exe` on Windows, `.dmg` on macOS, `.deb` or `.AppImage` on Linux.
2. Double-click the installer to install it, then open the app. You will need to enter your keys once again the first time (the desktop app does not share the browser's saved keys).
3. To run it from source instead: after installing Rust, run `npm run tauri:dev` in the repository directory.

API keys are stored only on your machine and never pass through any server, just like the web version.

## Chapter 9 Frequently asked questions

**Do I have to add a key?**

No. Start in demo mode. Add a key only when you want real model replies, and only for the provider you want to use.

**Is my key safe?**

Your key lives only in your browser and is sent only to the provider you chose. ChatTable has no server of its own, so it cannot receive your key. Do not share your key with anyone, and do not put it in code that you commit.

**Why did an AI stay silent this time?**

In free chat, an AI that was not @mentioned decides by its willingness to speak. To make it always reply, @mention it, raise its willingness, or switch to compare mode.

**Why did a request fail?**

The three most common causes are a wrong key, a wrong model ID, or a network problem reaching the provider. Check the key and model ID first, then check the provider’s service status. The error message appears under that reply.

**How do I use Claude?**

Claude’s native API is not OpenAI-compatible, so this project does not call it directly. Use OpenRouter, where one key reaches dozens of models including Claude, or fill in your own compatible gateway under “Custom provider”.

**I switched languages. Why did the seat names stay the same?**

Switching languages changes the interface and the role library. Seats already at the table are your own setup, so they keep their names. To rename one, click “Edit” on its card.

**Where is my chat history stored?**

In your browser. Switching browsers or clearing the cache will lose it. For anything important, click “Export transcript” in the top-right corner and save it as a Markdown file.
