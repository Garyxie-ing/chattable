import { useEffect, useRef, useState } from 'react'
import type { ChatMessage, ChatMode, Seat } from '../types'
import type { Translation } from '../i18n'
import { formatCost } from '../lib/cost'

interface Props {
  t: Translation
  messages: ChatMessage[]
  seats: Seat[]
  mode: ChatMode
  onModeChange: (mode: ChatMode) => void
  onSend: (text: string) => void
  sending: boolean
  todayCost: number
  todayTokens: number
}

function exportMessagesAsMarkdown(messages: ChatMessage[], t: Translation): void {
  const lines: string[] = ['# ChatTable', '']
  for (const m of messages) {
    if (m.role === 'user') {
      lines.push(`## ${t.chatYou}`, '', m.content, '')
    } else if (m.role === 'seat') {
      const name = m.seatName ?? 'AI'
      lines.push(`## ${name}`, '', m.content, '')
    } else {
      lines.push(`## System`, '', m.content, '')
    }
  }
  const date = new Date().toISOString().slice(0, 10)
  const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `chattable-${date}.md`
  a.click()
  URL.revokeObjectURL(url)
}

const MODES: ChatMode[] = ['free', 'compare', 'debate']

// 中央聊天区：你 + 桌上的 AI 在同一个框里聊。
// @人名可以点名；每条 AI 回复下面显示估算 token 和费用。
export function ChatPanel({ t, messages, seats, mode, onModeChange, onSend, sending, todayCost, todayTokens }: Props) {
  const [text, setText] = useState('')
  const [showMentions, setShowMentions] = useState(false)
  const listRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight })
  }, [messages])

  function submit() {
    const value = text.trim()
    if (!value || sending) return
    onSend(value)
    setText('')
    setShowMentions(false)
  }

  function insertMention(seat: Seat) {
    setText((prev) => `${prev}@${seat.name} `)
    setShowMentions(false)
  }

  const modeKey: Record<ChatMode, 'modeFree' | 'modeCompare' | 'modeDebate'> = {
    free: 'modeFree',
    compare: 'modeCompare',
    debate: 'modeDebate',
  }
  const modeDescKey: Record<ChatMode, 'modeFreeDesc' | 'modeCompareDesc' | 'modeDebateDesc'> = {
    free: 'modeFreeDesc',
    compare: 'modeCompareDesc',
    debate: 'modeDebateDesc',
  }

  return (
    <section className="panel chat-panel" aria-label={t.modeLabel}>
      <div className="mode-row">
        <div className="mode-tabs" role="tablist" aria-label={t.modeLabel}>
          {MODES.map((m) => (
            <button key={m} role="tab" aria-selected={mode === m} className={mode === m ? 'active' : ''} onClick={() => onModeChange(m)}>
              {t[modeKey[m]]}
            </button>
          ))}
        </div>
        <span className="muted small">{t[modeDescKey[mode]]}</span>
        <button className="btn" onClick={() => exportMessagesAsMarkdown(messages, t)} disabled={messages.length === 0}>
          {t.chatExport}
        </button>
      </div>

      <div className="cost-bar">
        <strong>{t.costTitle}</strong>
        <span>
          {t.costToday}: {formatCost(todayCost)} · {todayTokens} {t.costTokens}
        </span>
        <span className="muted small">{t.costEstimateNote}</span>
      </div>

      <div className="message-list" ref={listRef}>
        {messages.length === 0 && (
          <div className="empty-chat">
            <h3>{t.chatEmptyTitle}</h3>
            <p>{t.chatEmptyBody}</p>
          </div>
        )}
        {messages.map((m) => (
          <article key={m.id} className={`message ${m.role}`}>
            {m.role === 'user' ? (
              <>
                <div className="msg-head">
                  <span className="avatar user-avatar">👤</span>
                  <strong>{t.chatYou}</strong>
                </div>
                <p className="msg-body">{m.content}</p>
              </>
            ) : m.role === 'seat' ? (
              <>
                <div className="msg-head">
                  <span className="avatar" style={{ background: m.seatColor }}>
                    {m.seatEmoji}
                  </span>
                  <strong>{m.seatName}</strong>
                  <span className="muted small">{m.model}</span>
                  {m.streaming && <span className="muted small">{t.chatThinking}</span>}
                </div>
                <p className="msg-body">{m.content || t.chatThinking}</p>
                {(m.tokensOut !== undefined || m.cost !== undefined) && (
                  <p className="muted small">
                    {t.costPerMessage}: {m.tokensOut ?? 0} {t.costTokens} · {formatCost(m.cost ?? 0)}
                    {m.error ? ` · ${m.error}` : ''}
                  </p>
                )}
                {m.error && !m.tokensOut && <p className="error-text">{m.error}</p>}
              </>
            ) : (
              <p className="msg-body system-msg">{m.content}</p>
            )}
          </article>
        ))}
      </div>

      <div className="composer">
        {showMentions && (
          <div className="mention-list">
            {seats
              .filter((s) => s.enabled && !s.muted)
              .map((s) => (
                <button key={s.id} onClick={() => insertMention(s)}>
                  {s.emoji} {s.name}
                </button>
              ))}
          </div>
        )}
        <textarea
          rows={3}
          value={text}
          placeholder={t.chatPlaceholder}
          onChange={(e) => {
            setText(e.target.value)
            setShowMentions(e.target.value.includes('@'))
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault()
              submit()
            }
          }}
          aria-label={t.chatPlaceholderMention}
        />
        <button className="btn btn-primary" onClick={submit} disabled={sending || !text.trim()}>
          {t.chatSend}
        </button>
      </div>
      <p className="muted small">{t.chatPlaceholderMention}</p>
    </section>
  )
}
