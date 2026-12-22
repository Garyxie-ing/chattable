import { useEffect, useMemo, useState } from 'react'
import type { ChatMessage, ChatMode, RoleCard, Seat } from './types'
import { LANGUAGES, detectLanguage, saveLanguage, translations } from './i18n'
import type { Language } from './i18n'
import { loadRoles } from './lib/roles'
import { chatCompletions } from './lib/llm'
import { demoChairSummary, demoReply } from './lib/demo'
import { costFor } from './data/pricing'
import { estimateTokens } from './lib/cost'
import {
  defaultSeats,
  loadDemoMode,
  loadSeats,
  newId,
  saveDemoMode,
  saveSeats,
  seatToSystemMessages,
  shouldSpeak,
} from './lib/storage'
import { buildExportMarkdown, downloadText } from './lib/exportMd'
import { SeatPanel } from './components/SeatPanel'
import { RoleLibrary } from './components/RoleLibrary'
import { SeatEditor } from './components/SeatEditor'
import { ChatPanel } from './components/ChatPanel'

function roleToSeat(role: RoleCard): Seat {
  return {
    id: newId('seat'),
    name: role.name,
    emoji: role.emoji,
    color: role.color,
    providerId: role.providerId,
    providerLabel: role.providerLabel,
    baseURL: role.baseURL,
    model: role.model,
    apiKey: '',
    systemPrompt: role.systemPrompt,
    temperature: role.temperature,
    topP: role.topP,
    enabled: true,
    muted: false,
    willingness: role.willingness,
    keywords: role.keywords,
  }
}

function initialSeats(lang: Language): Seat[] {
  const saved = loadSeats()
  if (saved) return saved
  // 第一次打开：按当前语言从角色库取前三个角色当默认座位。
  const roles = loadRoles(lang)
  const picked = ['blunt-programmer', 'rational-analyst', 'warm-mentor']
    .map((id) => roles.find((r) => r.id === id))
    .filter((r): r is RoleCard => Boolean(r))
  if (picked.length > 0) return picked.map(roleToSeat)
  return defaultSeats()
}

export default function App() {
  const [lang, setLang] = useState<Language>(() => detectLanguage())
  const t = translations[lang]
  const [seats, setSeats] = useState<Seat[]>(() => initialSeats(detectLanguage()))
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [mode, setMode] = useState<ChatMode>('free')
  const [demoMode, setDemoMode] = useState<boolean>(() => loadDemoMode())
  const [sending, setSending] = useState(false)
  const [editing, setEditing] = useState<Seat | null | undefined>(undefined) // undefined = 关闭

  const roles = useMemo(() => loadRoles(lang), [lang])
  const seatedRoleIds = useMemo(() => {
    // 角色是否已在桌上：按名字判断（角色名在同语言下唯一）
    return new Set(roles.filter((r) => seats.some((s) => s.name === r.name)).map((r) => r.id))
  }, [roles, seats])

  useEffect(() => saveSeats(seats), [seats])
  useEffect(() => saveDemoMode(demoMode), [demoMode])

  const today = new Date().toDateString()
  const todayMessages = messages.filter((m) => new Date(m.timestamp).toDateString() === today)
  const todayCost = todayMessages.reduce((sum, m) => sum + (m.cost ?? 0), 0)
  const todayTokens = todayMessages.reduce((sum, m) => sum + (m.tokensIn ?? 0) + (m.tokensOut ?? 0), 0)

  function changeLanguage(next: Language) {
    setLang(next)
    saveLanguage(next)
  }

  function updateSeat(id: string, patch: Partial<Seat>) {
    setSeats((prev) => prev.map((s) => (s.id === id ? { ...s, ...patch } : s)))
  }

  function saveSeat(seat: Seat) {
    setSeats((prev) => {
      const exists = prev.some((s) => s.id === seat.id)
      return exists ? prev.map((s) => (s.id === seat.id ? seat : s)) : [...prev, seat]
    })
    setEditing(undefined)
  }

  function addRole(role: RoleCard) {
    setSeats((prev) => [...prev, roleToSeat(role)])
  }

  function transcriptFor(userText: string): string {
    const userLabel = lang === 'zh-CN' ? '用户' : 'User'
    const history = messages
      .slice(-10)
      .map((m) => `${m.role === 'user' ? userLabel : (m.seatName ?? 'AI')}：${m.content}`)
      .join('\n')
    return `${history}\n${userLabel}：${userText}`
  }

  async function replyFromSeat(seat: Seat, userText: string, round: number, existingMsgId?: string): Promise<void> {
    const msgId = existingMsgId ?? newId('msg')
    const placeholder: ChatMessage = {
      id: msgId,
      role: 'seat',
      seatId: seat.id,
      seatName: seat.name,
      seatEmoji: seat.emoji,
      seatColor: seat.color,
      model: seat.model,
      content: '',
      timestamp: Date.now(),
      streaming: true,
      error: undefined,
      tokensIn: undefined,
      tokensOut: undefined,
      cost: undefined,
    }
    setMessages((prev) => {
      const exists = prev.some((m) => m.id === msgId)
      return exists ? prev.map((m) => (m.id === msgId ? { ...m, ...placeholder } : m)) : [...prev, placeholder]
    })
    const tokensIn = estimateTokens(transcriptFor(userText))

    try {
      let content = ''
      let tokensOut = 0
      if (demoMode) {
        // 演示模式：不调任何接口，按人设生成演示回复
        await new Promise((r) => setTimeout(r, 500 + Math.random() * 700))
        content = demoReply(seat, userText, lang, round)
        tokensOut = estimateTokens(content)
      } else {
        const result = await chatCompletions({
          seat,
          messages: seatToSystemMessages(seat, transcriptFor(userText), lang),
          onToken: (delta) => {
            content += delta
            setMessages((prev) => prev.map((m) => (m.id === msgId ? { ...m, content } : m)))
          },
        })
        content = result.content
        tokensOut = result.usage?.completion_tokens ?? estimateTokens(content)
      }
      const cost = costFor(seat.model, tokensIn, tokensOut)
      setMessages((prev) =>
        prev.map((m) =>
          m.id === msgId ? { ...m, content, streaming: false, tokensIn, tokensOut, cost, error: undefined } : m,
        ),
      )
    } catch (err) {
      const message = err instanceof Error ? err.message : t.chatErrorCallFailed
      setMessages((prev) =>
        prev.map((m) =>
          m.id === msgId
            ? { ...m, streaming: false, content: '', error: message, tokensIn, tokensOut: 0, cost: 0 }
            : m,
        ),
      )
    }
  }

  async function retrySeatMessage(messageId: string) {
    const msgIndex = messages.findIndex((m) => m.id === messageId)
    if (msgIndex < 0) return
    const msg = messages[msgIndex]
    if (msg.role !== 'seat' || !msg.error || msg.streaming) return
    const priorUser = [...messages.slice(0, msgIndex)].reverse().find((m) => m.role === 'user')
    if (!priorUser) return
    const seat = msg.seatId ? seats.find((s) => s.id === msg.seatId) : undefined
    const fallbackSeat: Seat | undefined = seat ?? (msg.seatId
      ? {
          id: msg.seatId,
          name: msg.seatName ?? 'AI',
          emoji: msg.seatEmoji ?? '🤖',
          color: msg.seatColor ?? '#888',
          providerId: 'custom',
          providerLabel: 'Custom',
          baseURL: '',
          model: msg.model ?? '',
          apiKey: '',
          systemPrompt: '',
          temperature: 0.7,
          topP: 0.9,
          enabled: true,
          muted: false,
          willingness: 50,
          keywords: [],
        }
      : undefined)
    if (!fallbackSeat) return
    setSending(true)
    try {
      await replyFromSeat(fallbackSeat, priorUser.content, 0, messageId)
    } finally {
      setSending(false)
    }
  }

  async function send(userText: string) {
    if (sending) return
    const mentioned = seats.filter((s) => s.enabled && !s.muted && userText.includes(`@${s.name}`))
    const speakers = seats.filter((s) => shouldSpeak(s, userText, mentioned.some((m) => m.id === s.id), mode))
    setMessages((prev) => [
      ...prev,
      { id: newId('msg'), role: 'user', content: userText, timestamp: Date.now() },
    ])
    if (speakers.length === 0) {
      setMessages((prev) => [
        ...prev,
        { id: newId('msg'), role: 'system', content: t.chatErrorNoSeat, timestamp: Date.now() },
      ])
      return
    }
    setSending(true)
    try {
      // 并行回复：桌上的 AI 同时说话
      await Promise.all(speakers.map((s, i) => replyFromSeat(s, userText, i)))
      // 辩论模式：最后由第一位发言者做主席汇总
      if (mode === 'debate' && speakers.length > 1) {
        const chair = speakers[0]
        const summaryId = newId('msg')
        setMessages((prev) => [
          ...prev,
          {
            id: summaryId,
            role: 'seat',
            seatId: chair.id,
            seatName: `${chair.name} · ${t.chatChairSummary}`,
            seatEmoji: chair.emoji,
            seatColor: chair.color,
            model: chair.model,
            content: demoMode ? demoChairSummary(speakers.map((s) => s.name), lang) : '',
            timestamp: Date.now(),
            streaming: !demoMode,
          },
        ])
        if (!demoMode) {
          try {
            const history = messages
              .slice(-12)
              .map((m) => `${m.seatName ?? (lang === 'zh-CN' ? '用户' : 'User')}：${m.content}`)
              .join('\n')
            const result = await chatCompletions({
              seat: chair,
              messages: seatToSystemMessages(
                chair,
                lang === 'zh-CN'
                  ? `以下是刚才的辩论记录，请用中文做主席汇总：先讲共识，再讲分歧，最后给下一步建议。\n${history}`
                  : `Below is the debate so far. Summarize as chair: consensus first, then disagreements, then next steps.\n${history}`,
                lang,
              ),
            })
            setMessages((prev) => prev.map((m) => (m.id === summaryId ? { ...m, content: result.content, streaming: false } : m)))
          } catch {
            setMessages((prev) =>
              prev.map((m) =>
                m.id === summaryId ? { ...m, content: demoChairSummary(speakers.map((s) => s.name), lang), streaming: false } : m,
              ),
            )
          }
        }
      }
    } finally {
      setSending(false)
    }
  }

  function exportTranscript() {
    const modeLabel = mode === 'free' ? t.modeFree : mode === 'compare' ? t.modeCompare : t.modeDebate
    const md = buildExportMarkdown(messages, seats, lang, modeLabel)
    const date = new Date().toISOString().slice(0, 10)
    downloadText(`${t.exportFileName}-${date}.md`, md)
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="brand">
          <span className="logo" aria-hidden="true">
            🪑
          </span>
          <div>
            <h1>ChatTable</h1>
            <p>{t.appTagline}</p>
          </div>
        </div>
        <div className="header-actions">
          <label className="demo-toggle" title={t.headerDemoHint}>
            <input type="checkbox" checked={demoMode} onChange={(e) => setDemoMode(e.target.checked)} />
            {t.headerDemoMode}
          </label>
          <label className="lang-switch">
            {t.headerLanguage}
            <select value={lang} onChange={(e) => changeLanguage(e.target.value as Language)} aria-label={t.headerLanguage}>
              {LANGUAGES.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.label}
                </option>
              ))}
            </select>
          </label>
          <button className="btn" onClick={exportTranscript}>
            {t.headerExport}
          </button>
          <button
            className="btn"
            onClick={() => {
              setMessages([])
            }}
          >
            {t.headerClear}
          </button>
        </div>
      </header>

      <main className="layout">
        <aside className="sidebar">
          <SeatPanel
            t={t}
            seats={seats}
            onToggleMute={(id) => {
              const seat = seats.find((s) => s.id === id)
              if (seat) updateSeat(id, { muted: !seat.muted })
            }}
            onEdit={(seat) => setEditing(seat)}
            onDuplicate={(seat) => {
              const copy: Seat = { ...seat, id: newId('seat'), name: `${seat.name} 2` }
              setSeats((prev) => [...prev, copy])
            }}
            onDelete={(id) => setSeats((prev) => prev.filter((s) => s.id !== id))}
            onWillingness={(id, value) => updateSeat(id, { willingness: value })}
            onAdd={() => setEditing(null)}
          />
          <RoleLibrary t={t} roles={roles} seatedIds={seatedRoleIds} onLoad={addRole} />
        </aside>
        <ChatPanel
          t={t}
          messages={messages}
          seats={seats}
          mode={mode}
          onModeChange={setMode}
          onSend={send}
          onRetry={retrySeatMessage}
          sending={sending}
          todayCost={todayCost}
          todayTokens={todayTokens}
        />
      </main>

      <footer className="app-footer">
        <p>{t.footerNote}</p>
        <p className="muted small">
          {t.costPriceNote} {t.appSubtitle}
        </p>
      </footer>

      {editing !== undefined && (
        <SeatEditor t={t} seat={editing} onSave={saveSeat} onClose={() => setEditing(undefined)} />
      )}
    </div>
  )
}
