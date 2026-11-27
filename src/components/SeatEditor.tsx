import { useEffect, useState } from 'react'
import type { Seat } from '../types'
import type { Translation } from '../i18n'
import { PROVIDER_PRESETS, getProvider } from '../data/providers'

interface Props {
  t: Translation
  seat: Seat | null // null = 新建
  onSave: (seat: Seat) => void
  onClose: () => void
}

const COLORS = ['#3b82f6', '#0ea5e9', '#ec4899', '#f59e0b', '#22c55e', '#a855f7', '#ef4444', '#14b8a6']

// 座位编辑器：自定义桌上的 AI ——
// 换名字、换人设、换服务商、换模型、换温度、换说话意愿，全在这里改。
export function SeatEditor({ t, seat, onSave, onClose }: Props) {
  const [form, setForm] = useState<Seat>(
    seat ?? {
      id: `seat-${Date.now().toString(36)}`,
      name: '',
      emoji: '🤖',
      color: COLORS[0],
      providerId: 'deepseek',
      providerLabel: 'DeepSeek',
      baseURL: 'https://api.deepseek.com/v1',
      model: 'deepseek-chat',
      apiKey: '',
      systemPrompt: '',
      temperature: 0.7,
      topP: 0.9,
      enabled: true,
      muted: false,
      willingness: 70,
      keywords: [],
    },
  )
  const [customModel, setCustomModel] = useState('')
  const provider = getProvider(form.providerId)
  const isCustomModel = form.providerId === 'custom' || !provider.models.includes(form.model)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  function changeProvider(id: string) {
    const p = getProvider(id)
    setForm((f) => ({
      ...f,
      providerId: id,
      providerLabel: p.label,
      baseURL: p.baseURL,
      model: p.models[0] ?? '',
    }))
    setCustomModel('')
  }

  function save() {
    if (!form.name.trim()) return
    const model = isCustomModel && customModel.trim() ? customModel.trim() : form.model
    onSave({ ...form, name: form.name.trim(), model })
  }

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={seat ? t.editorTitleEdit : t.editorTitleAdd}>
      <div className="modal">
        <h2>{seat ? t.editorTitleEdit : t.editorTitleAdd}</h2>
        <div className="form-grid">
          <label>
            {t.editorName}
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Blunt Programmer" />
          </label>
          <label>
            {t.editorEmoji}
            <input value={form.emoji} onChange={(e) => setForm({ ...form, emoji: e.target.value })} />
          </label>
          <label>
            {t.editorColor}
            <span className="color-row">
              {COLORS.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`color-dot ${form.color === c ? 'selected' : ''}`}
                  style={{ background: c }}
                  onClick={() => setForm({ ...form, color: c })}
                  aria-label={c}
                />
              ))}
            </span>
          </label>
          <label>
            {t.editorProvider}
            <select value={form.providerId} onChange={(e) => changeProvider(e.target.value)}>
              {PROVIDER_PRESETS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>
            <span className="muted small">{provider.note}</span>
          </label>
          <label>
            {t.editorBaseUrl}
            <input
              value={form.baseURL}
              onChange={(e) => setForm({ ...form, baseURL: e.target.value })}
              placeholder="https://api.example.com/v1"
            />
          </label>
          <label>
            {t.editorModel}
            {provider.models.length > 0 && !isCustomModel ? (
              <select value={form.model} onChange={(e) => setForm({ ...form, model: e.target.value })}>
                {provider.models.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
                <option value="__custom__">Custom…</option>
              </select>
            ) : (
              <input
                value={customModel || form.model}
                onChange={(e) => setCustomModel(e.target.value)}
                placeholder={t.editorCustomModel}
              />
            )}
            {form.model === '__custom__' && (
              <input value={customModel} onChange={(e) => setCustomModel(e.target.value)} placeholder={t.editorCustomModel} />
            )}
          </label>
          <label>
            {t.editorApiKey}
            <input
              type="password"
              value={form.apiKey}
              onChange={(e) => setForm({ ...form, apiKey: e.target.value })}
              placeholder={t.editorApiKeyPlaceholder}
              autoComplete="off"
            />
            <span className="muted small">{t.editorApiKeyStoredLocally}</span>
          </label>
          <label className="full">
            {t.editorSystemPrompt}
            <textarea
              rows={4}
              value={form.systemPrompt}
              onChange={(e) => setForm({ ...form, systemPrompt: e.target.value })}
            />
          </label>
          <label>
            {t.editorTemperature}: {form.temperature}
            <input
              type="range"
              min={0}
              max={1}
              step={0.1}
              value={form.temperature}
              onChange={(e) => setForm({ ...form, temperature: Number(e.target.value) })}
            />
          </label>
          <label>
            {t.editorTopP}: {form.topP}
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={form.topP}
              onChange={(e) => setForm({ ...form, topP: Number(e.target.value) })}
            />
          </label>
          <label>
            {t.editorWillingness}: {form.willingness}
            <input
              type="range"
              min={0}
              max={100}
              value={form.willingness}
              onChange={(e) => setForm({ ...form, willingness: Number(e.target.value) })}
            />
          </label>
          <label>
            {t.editorKeywords}
            <input
              value={form.keywords.join(', ')}
              onChange={(e) =>
                setForm({
                  ...form,
                  keywords: e.target.value
                    .split(/[,，]/)
                    .map((s) => s.trim())
                    .filter(Boolean),
                })
              }
              placeholder={t.editorKeywordsPlaceholder}
            />
          </label>
        </div>
        <p className="muted small">{t.editorCustomProviderNote}</p>
        <div className="modal-actions">
          <button className="btn" onClick={onClose}>
            {t.editorCancel}
          </button>
          <button className="btn btn-primary" onClick={save} disabled={!form.name.trim()}>
            {t.editorSave}
          </button>
        </div>
      </div>
    </div>
  )
}
