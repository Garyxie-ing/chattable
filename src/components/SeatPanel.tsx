import type { Seat } from '../types'
import type { Translation } from '../i18n'

interface Props {
  t: Translation
  seats: Seat[]
  onToggleMute: (id: string) => void
  onEdit: (seat: Seat) => void
  onDuplicate: (seat: Seat) => void
  onDelete: (id: string) => void
  onWillingness: (id: string, value: number) => void
  onAdd: () => void
}

// 左侧：桌上的 AI 座位列表。每个座位都能禁言、改意愿、编辑、复制、移出。
export function SeatPanel({ t, seats, onToggleMute, onEdit, onDuplicate, onDelete, onWillingness, onAdd }: Props) {
  return (
    <section className="panel seats-panel" aria-label={t.seatsTitle}>
      <div className="panel-head">
        <h2>{t.seatsTitle}</h2>
        <button className="btn btn-primary btn-small" onClick={onAdd}>
          + {t.seatsAdd}
        </button>
      </div>
      {seats.length === 0 && <p className="muted">{t.seatsEmpty}</p>}
      <ul className="seat-list">
        {seats.map((seat) => (
          <li key={seat.id} className={`seat-card ${seat.muted ? 'muted-seat' : ''} ${!seat.enabled ? 'disabled-seat' : ''}`}>
            <div className="seat-top">
              <span className="avatar" style={{ background: seat.color }}>
                {seat.emoji}
              </span>
              <div className="seat-meta">
                <strong>{seat.name}</strong>
                <span className="muted small">
                  {seat.providerLabel} · {seat.model}
                </span>
                <span className="muted small">
                  {!seat.apiKey && seat.providerId !== 'ollama' ? t.seatsNoKey : t.seatsEnabled}
                  {seat.muted ? ` · ${t.seatsMuted}` : ''}
                </span>
              </div>
            </div>
            <label className="slider-row">
              <span>
                {t.seatsWillingness}: {seat.willingness}
              </span>
              <input
                type="range"
                min={0}
                max={100}
                value={seat.willingness}
                onChange={(e) => onWillingness(seat.id, Number(e.target.value))}
                aria-label={`${seat.name} ${t.seatsWillingness}`}
              />
            </label>
            <div className="seat-actions">
              <button className="btn btn-small" onClick={() => onToggleMute(seat.id)}>
                {seat.muted ? t.seatsUnmute : t.seatsMute}
              </button>
              <button className="btn btn-small" onClick={() => onEdit(seat)}>
                {t.seatsEdit}
              </button>
              <button className="btn btn-small" onClick={() => onDuplicate(seat)}>
                {t.seatsDuplicate}
              </button>
              <button
                className="btn btn-small btn-danger"
                onClick={() => {
                  if (window.confirm(t.seatsDeleteConfirm)) onDelete(seat.id)
                }}
              >
                {t.seatsDelete}
              </button>
            </div>
          </li>
        ))}
      </ul>
      <p className="muted small">{t.seatsWillingnessHint}</p>
    </section>
  )
}
