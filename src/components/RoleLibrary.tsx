import { useState } from 'react'
import type { RoleCard } from '../types'
import type { Translation } from '../i18n'

interface Props {
  t: Translation
  roles: RoleCard[]
  seatedIds: Set<string>
  onLoad: (role: RoleCard) => void
}

// 角色库：角色来自 roles/*.md 文件，不是写死在代码里的。
export function RoleLibrary({ t, roles, seatedIds, onLoad }: Props) {
  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase()
  const filtered = roles.filter((role) => {
    if (!q) return true
    return (
      role.name.toLowerCase().includes(q) ||
      role.model.toLowerCase().includes(q) ||
      role.providerLabel.toLowerCase().includes(q)
    )
  })

  return (
    <section className="panel roles-panel" aria-label={t.rolesTitle}>
      <h2>{t.rolesTitle}</h2>
      <p className="muted small">{t.rolesHint}</p>
      <input
        type="search"
        className="role-search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={t.rolesSearchPlaceholder}
        aria-label={t.rolesSearchPlaceholder}
      />
      {filtered.length === 0 ? (
        <p className="muted small">{t.rolesNoMatch}</p>
      ) : (
        <ul className="role-list">
          {filtered.map((role) => {
            const seated = seatedIds.has(role.id)
            return (
              <li key={role.id} className="role-card">
                <span className="avatar" style={{ background: role.color }}>
                  {role.emoji}
                </span>
                <div className="role-meta">
                  <strong>{role.name}</strong>
                  <span className="muted small">
                    {role.providerLabel} · {role.model}
                  </span>
                </div>
                <button className="btn btn-small" disabled={seated} onClick={() => onLoad(role)}>
                  {seated ? t.rolesLoaded : t.rolesLoad}
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
