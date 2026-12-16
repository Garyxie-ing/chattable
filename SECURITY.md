# 安全策略 / Security Policy

## 你的 API Key 存在哪里 / Where your API keys live

ChatTable 没有自己的服务器。你填写的 API Key 只保存在你自己浏览器的
`localStorage` 里，并且只会发送给你自己填写的那个服务商接口地址。
演示站（GitHub Pages）也一样：它只是静态页面，收不到你的 Key。

ChatTable has no server of its own. API keys you enter are stored only in
your own browser's `localStorage` and are sent only to the provider endpoint
you configured. The GitHub Pages demo is a static site and never receives
your keys.

使用时请注意 / Please note:

- 不要在公共电脑上保存真实 Key，用完请清除浏览器数据。
  Do not save real keys on a shared computer; clear browser data afterwards.
- 只填写你信任的服务商接口地址；Key 会发给该地址。
  Only enter provider endpoints you trust; your key is sent to that address.
- 不要把带 Key 的截图、导出文件或 `.env` 提交到 Issue / PR 里。
  Never paste screenshots, exports, or `.env` files containing keys into
  issues or pull requests.

## 报告漏洞 / Reporting a vulnerability

如果你发现安全问题（例如 Key 可能被泄露到第三方），请**不要**开公开
Issue，而是通过 GitHub 的私密漏洞报告功能提交：
仓库页面 → **Security** → **Report a vulnerability**。
我们会尽快确认并修复，修复后会在更新说明中致谢（除非你希望匿名）。

If you find a security issue (for example, a way keys could leak to a third
party), please do **not** open a public issue. Use GitHub private
vulnerability reporting instead: repository → **Security** →
**Report a vulnerability**. We will acknowledge and fix it as soon as we
can, and credit you in the release notes unless you prefer to stay anonymous.

## 支持版本 / Supported versions

只维护 `main` 分支的最新版本，请先在最新版上确认问题仍然存在。

Only the latest version on the `main` branch is maintained. Please confirm
the issue still exists on the latest version before reporting.
