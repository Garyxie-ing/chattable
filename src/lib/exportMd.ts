import type { ChatMessage, Seat } from '../types'
import type { Language as Lang } from '../i18n'

// 导出：把当前会话导出为 Markdown，带座位名、模型和时间。
export function buildExportMarkdown(
  messages: ChatMessage[],
  seats: Seat[],
  lang: Lang,
  modeLabel: string,
): string {
  const title = lang === 'zh-CN' ? '# ChatTable 聊天记录' : '# ChatTable Transcript'
  const lines: string[] = [title, '']
  lines.push(
    lang === 'zh-CN'
      ? `导出时间：${new Date().toLocaleString('zh-CN')} · 模式：${modeLabel} · 桌上座位：${seats.map((s) => `${s.name}（${s.model}）`).join('、')}`
      : `Exported: ${new Date().toLocaleString('en-US')} · Mode: ${modeLabel} · Seats: ${seats.map((s) => `${s.name} (${s.model})`).join(', ')}`,
  )
  lines.push('')
  for (const m of messages) {
    const time = new Date(m.timestamp).toLocaleTimeString(lang === 'zh-CN' ? 'zh-CN' : 'en-US')
    if (m.role === 'user') {
      lines.push(`## 👤 ${lang === 'zh-CN' ? '你' : 'You'} · ${time}`, '', m.content, '')
    } else if (m.role === 'seat') {
      const meta = [m.seatName, m.model].filter(Boolean).join(' · ')
      lines.push(`## ${m.seatEmoji ?? ''} ${meta} · ${time}`, '', m.content, '')
      if (m.tokensOut !== undefined || m.cost !== undefined) {
        lines.push(
          lang === 'zh-CN'
            ? `> 估算：${m.tokensOut ?? 0} token，约 ¥${(m.cost ?? 0).toFixed(4)}`
            : `> Estimated: ${m.tokensOut ?? 0} tokens, about ¥${(m.cost ?? 0).toFixed(4)}`,
        )
        lines.push('')
      }
    } else {
      lines.push(`## ${m.content}`, '')
    }
  }
  return lines.join('\n')
}

export function downloadText(filename: string, text: string): void {
  const blob = new Blob([text], { type: 'text/markdown;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}
