# AGENTS.md — 给 AI 辅助贡献者的说明 / Notes for AI-assisted contributors

ChatTable 是 Web 优先的多 AI 群聊（AI 圆桌）：把 GPT、DeepSeek、Claude 等多个 AI 拉上同一张桌子讨论，开完会出结果。React + Vite + TypeScript，MIT 协议。
ChatTable is a web-first multi-AI group chat (AI roundtable): seat GPT, DeepSeek, Claude and others at one table and leave with a result. React + Vite + TypeScript, MIT licensed.

## 快速开始 / Quick start

```bash
npm install
npm run dev     # http://localhost:5173 — no API key needed, demo mode works out of the box
npm run build   # tsc -b && vite build — must pass before you open a PR
```

## 仓库结构 / Layout

- `src/App.tsx` — 主界面与发言逻辑 / main UI and speaking logic
- `src/components/` — `ChatPanel`、`SeatPanel`、`SeatEditor`、`RoleLibrary`
- `src/data/providers.ts` — 服务商预设 `PROVIDER_PRESETS` / provider presets
- `src/lib/` — `llm.ts`（模型调用）、`demo.ts`（无 Key 演示回复）、`roles.ts`、`cost.ts`、`exportMd.ts`、`storage.ts`
- `src/i18n/zh-CN.ts`、`src/i18n/en-US.ts` — 中英双语文案 / bilingual UI strings
- `roles/zh/`、`roles/en/` — 角色库，每边 21 个角色文件 / role library, 21 role files per language
- `docs/` — 中英文用户指南 / user guides in Chinese and English

## 硬性规则 / Hard rules

1. **双语齐全**：改任何界面文案，中英文两套翻译都要改（`src/i18n/zh-CN.ts` 和 `src/i18n/en-US.ts`），缺一个编译会报错。/ **Bilingual always**: any UI string change must land in both `zh-CN.ts` and `en-US.ts`.
2. **一个 PR 只做一件事**：一个角色、一个服务商或一个功能。/ **One PR, one thing**: one role, one provider, or one feature.
3. **不提交密钥**：不要提交真实 API Key 或 `.env` 文件。/ **No secrets**: never commit real API keys or `.env` files.
4. **演示回复必须标注**：`src/lib/demo.ts` 的模板必须明确是演示内容，不能假装真实模型输出；中英文模板数量保持一致。/ **Demo replies stay labelled** as demo content, and zh/en template counts stay in sync.
5. **只接官方兼容接口**：新增服务商只加官方 OpenAI 兼容接口，不做网页抓取。/ **Official APIs only** for new providers; no web scraping.
6. **提交前跑构建**：`npm run build` 通过，并在 PR 描述里写清改了什么、怎么验证。/ **Build before PR**: `npm run build` must pass; describe what changed and how you verified it.

## 最容易的贡献入口 / Easiest ways in

- 加一个角色（不用改代码）：照现有格式加 `roles/zh/你的角色.md` 和 `roles/en/your-role.md` 两份。/ Add a role (no code): copy the format of an existing pair in `roles/zh/` and `roles/en/`.
- 认领标着 `good first issue` 的 Issue：先在 Issue 下留言认领，再 Fork、改、提 PR。/ Claim a `good first issue`: comment to claim it first, then fork and open a PR.
- 完整说明见 [CONTRIBUTING.md](CONTRIBUTING.md)。/ See [CONTRIBUTING.md](CONTRIBUTING.md) for the full guide.
