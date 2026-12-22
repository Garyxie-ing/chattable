# ChatTable 聊天桌

![ChatTable — 把 AI 拉上桌，开完会出结果](docs/social-preview.png)

> **把 GPT、DeepSeek、Claude 拉上同一张桌子，开完会出结果。**

ChatTable 是一个开源的多 AI 群聊工具：你和多个 AI 坐在同一张桌子上聊天，它们会互相接话、会辩论、会投票，会后自动出一份结论。

**在线试用（不用安装、不用 Key）：https://garyxie-ing.github.io/chattable/** —— 打开演示模式就能直接玩。

[![Up For Grabs](https://img.shields.io/badge/Up%20For%20Grabs-good%20first%20issues-brightgreen)](https://up-for-grabs.net/) [![OSSDrop](https://img.shields.io/badge/OSSDrop-listed-blue)](https://ossdrop.com) [![AI-Catalog](https://img.shields.io/badge/AI--Catalog-listed-purple)](https://github.com/mehmetkahya0/AI-Catalog) [![awesome-ai](https://img.shields.io/badge/awesome--ai-listed-orange)](https://github.com/LinuxSuRen/awesome-ai) [![awesome-ai-agents](https://img.shields.io/badge/awesome--ai--agents-listed-teal)](https://github.com/slavakurilyak/awesome-ai-agents) [![carrot](https://img.shields.io/badge/carrot-listed-red)](https://github.com/xx025/carrot) [![Ignlab Launch](https://launch.ignlab.net/badge.php?slug=chattable)](https://launch.ignlab.net/t/chattable) [![linktre-tools](https://img.shields.io/badge/linktre--tools-listed-pink)](https://github.com/PennyJoly/linktre-tools) [![Listed in AIP](https://tpecka180.github.io/awesome-indie-projects/badges/1474474739.svg)](https://tpecka180.github.io/awesome-indie-projects/projects/1474474739/) [![every-chatgpt-gui](https://img.shields.io/badge/every--chatgpt--gui-listed-lightgrey)](https://github.com/billmei/every-chatgpt-gui) [![Listed in ToolIndex](https://toolindex.org/badges/toolindex.svg)](https://toolindex.org/) 想参与贡献？从 [good first issue](https://github.com/Garyxie-ing/chattable/labels/good%20first%20issue) 开始，详见 [CONTRIBUTING.md](CONTRIBUTING.md)。

英文版请看 [README-en.md](README-en.md)。使用说明书请看 [docs/user-guide.zh-CN.md](docs/user-guide.zh-CN.md)。

![ChatTable 对比模式中，一条提问收到三条演示回复](docs/demo-placeholder.png)

## 30 秒看懂

| 问题 | ChatTable 的做法 |
|---|---|
| 桌上是谁？ | 你自己定：换模型、换人设、换说话意愿，都能改 |
| 它们怎么聊？ | 自由群聊、对比、辩论三种模式，谁想说就说，可以沉默、可以插话 |
| 聊完有什么？ | 辩论模式会出主席汇总；任何会话都能一键导出 Markdown |
| 要花多少钱？ | 每条回复都显示估算 token 和费用，今天花了多少一目了然 |
| 没有 Key 能玩吗？ | 能。打开演示模式，不用 Key 就能试玩 |

## 快速开始：Fork → 填 1 个 Key → 部署

**第 1 步：Fork**

点右上角 Fork，把这个仓库 Fork 到你自己的账号。

**第 2 步：部署（二选一，点一下就行）**

[![部署到 Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Garyxie-ing/chattable)
[![部署到 Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/Garyxie-ing/chattable)

> 上面两个按钮会把本仓库克隆到你自己的 Vercel / Netlify 账号下部署，不用改地址。想部署你 Fork 的版本，在 Vercel / Netlify 里导入你 Fork 的仓库即可。Cloudflare Pages 没有官方一键按钮，请在 Cloudflare 控制台选“连接到 Git”，导入你 Fork 的仓库，构建命令填 `npm run build`，输出目录填 `dist`。

**第 3 步：本地运行（也可以直接在本地玩）**

```bash
npm install
npm run dev
```

打开 `http://localhost:5173` 就能用。

**第 4 步：填 1 个 Key（只填你想用的那一家）**

打开应用，点桌上任意座位的“编辑”，在服务商下拉框里选 DeepSeek，粘贴你的 Key，保存。Key 只存在你的浏览器里，只发给 DeepSeek，不会上传到任何地方。

不想填 Key？打开右上角的“演示模式（不用 Key）”，不用 Key 也能试玩。

## 桌上的 AI 能自定义吗？能，而且是这个项目的核心

答案是：能，分四个层次。

**1. 换模型**

每个座位都能选服务商和模型：DeepSeek、通义千问、智谱、Kimi、豆包、OpenAI、Gemini、Ollama 本地模型、OpenRouter，还有“自定义服务商”——任何兼容接口，填接口地址和模型编号就能坐上桌。

**2. 换人设**

每个座位都有自己的人设提示词、温度、多样性、说话意愿和关键词。点“编辑”就能改。

**3. 加一个自定义 AI（三步）**

1. 点左侧“加一个 AI”。
2. 选服务商（或选“自定义服务商”，填接口地址和模型编号），填名字、人设、密钥。
3. 点保存，新的 AI 就坐上桌了。

**4. 加一个角色（给所有人用）**

角色是文件，不是代码。加一个角色只需要加两个文件，不用改任何代码：

- `roles/zh/你的角色.md`
- `roles/en/你的角色.md`

文件格式照着现有的 21 个角色抄就行：开头写名字、服务商、模型、温度、说话意愿，正文写人设提示词。提交后，下次构建时角色库里就会出现它。

## 三种模式

- **自由群聊**：谁想说就说。被 @ 的一定会回；没被 @ 的按“说话意愿”决定回不回，消息里出现它的关键词时更愿意回。
- **对比模式**：所有在桌的 AI 同时回答同一个问题，方便横向对比。
- **辩论模式**：正反两方轮流发言，最后由第一位发言者做主席汇总：先讲共识，再讲分歧，最后给下一步建议。

其他功能：禁言某个座位、复制座位、移出座位、@ 点名、导出 Markdown 记录。

## 费用怎么看

- 每条 AI 回复下面都显示估算 token 数和费用。
- 顶部显示今天累计花了多少钱、多少 token。
- 费用是估算值，不是账单：中文约 1 字 1 个 token、英文约 4 字符 1 个 token；服务商实际返回用量时优先用真实值。
- 价格表在 `src/data/pricing.ts` 里，价格是约数、会变，请以各服务商官网为准，想改直接改这张表。

## 演示模式

右上角打开“演示模式（不用 Key）”后，不用填任何 Key 也能试玩：回复是按人设生成的演示内容，会明确标注，不会假装是真实模型输出。截图、录动图、给别人演示都用这个模式。

## 部署

- **Vercel**：点上面的部署按钮，或导入仓库，构建命令 `npm run build`，输出目录 `dist`。
- **Netlify**：点上面的部署按钮，或用仓库里的 `netlify.toml`。
- **Cloudflare Pages**：导入仓库，构建命令 `npm run build`，输出目录 `dist`。
- **Docker**：`docker compose up -d`，打开 `http://localhost:8080`。

本项目是纯前端应用，没有自己的服务器，部署的只是静态页面，零服务器成本。

## 同步到 Gitee

仓库里有 `.github/workflows/sync-gitee.yml`：每次推送到 `main` 后自动同步到 Gitee。

1. 在 Gitee 上新建一个同名空仓库。
2. 在 Gitee 设置里生成一个个人令牌（只需要仓库读写权限）。
3. 在 GitHub 仓库的 Settings → Secrets and variables → Actions 里加两个 Secrets：
   - `GITEE_TOKEN`：刚才生成的令牌
   - `GITEE_REPO`：Gitee 仓库地址，例如 `https://gitee.com/你的用户名/chattable.git`
4. 下次推送到 `main` 就会自动同步。令牌永远只放在 Secrets 里，不要写进代码。

## 技术栈

TypeScript + React + Vite，纯前端。只调官方 API，不做网页抓取。MIT 开源协议。

## 贡献

欢迎提交 Issue 和 PR，怎么做请看 [CONTRIBUTING.md](CONTRIBUTING.md)。最容易上手的贡献：

- 加一个角色：加两个角色文件（中文 + 英文各一个）
- 加一个服务商：加一行预设
- 加一种会议模式：参考辩论模式的实现
## 路线图

下一步在做的方向（都已拆成 Issue，欢迎认领，动手前先在 Issue 里留言，避免重复做）：

- 更顺手的聊天体验：角色库搜索、消息时间戳、消息删除、AI 回复失败后重试
- 更多玩法：新的会议模式、角色包、插件式服务商
- 桌面版：Tauri 打包，见 `desktop` 分支

想提新方向？直接开 Issue 讨论。

## 常见问题

**问：一定要填 Key 吗？**
答：不用。先开演示模式试玩；想用真实模型再填 Key，只填你想用的那一家。

**问：Key 安全吗？**
答：Key 只存在你的浏览器 localStorage 里，只发给你自己填的服务商。ChatTable 没有自己的服务器，收不到你的 Key。

**问：Claude 怎么接？**
答：Claude 原生接口不是兼容协议，本项目不直接调它。请走 OpenRouter（一个 Key 接几十家模型，包括 Claude），或在“自定义服务商”里填你的兼容网关地址。

**问：为什么有的 AI 这次没说话？**
答：自由群聊里，没被 @ 的 AI 按“说话意愿”决定回不回。想让它一定回，就 @ 它，或者调高它的说话意愿，或者切到对比模式。

## 许可证

MIT，见 [LICENSE](LICENSE)。
