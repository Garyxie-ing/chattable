import type { RoleCard } from '../types'
import { getProvider } from '../data/providers'
import type { Language } from '../i18n'

// 角色库：角色是数据，不是写死在代码里的字符串。
// 贡献一个新角色只需要加一个文件：roles/zh/xxx.md 和 roles/en/xxx.md，
// 不用改任何 TypeScript 代码，下次构建时会自动被收进来。
const zhModules = import.meta.glob('../../roles/zh/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>
const enModules = import.meta.glob('../../roles/en/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

function parseRole(file: string, raw: string): RoleCard | null {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
  if (!match) return null
  const head = match[1]
  const body = match[2].trim()
  const fields: Record<string, string> = {}
  for (const line of head.split('\n')) {
    const idx = line.indexOf(':')
    if (idx > 0) fields[line.slice(0, idx).trim()] = line.slice(idx + 1).trim()
  }
  const id = file.split('/').pop()?.replace(/\.md$/, '') ?? 'role'
  const providerId = fields.providerId || 'deepseek'
  const provider = getProvider(providerId)
  return {
    id,
    name: fields.name || id,
    emoji: fields.emoji || '🤖',
    color: fields.color || '#6366f1',
    providerId,
    providerLabel: provider.label,
    baseURL: provider.baseURL,
    model: fields.model || provider.models[0] || '',
    temperature: Number(fields.temperature ?? 0.7),
    topP: Number(fields.topP ?? 0.9),
    willingness: Number(fields.willingness ?? 70),
    keywords: (fields.keywords || '')
      .split(/[,，]/)
      .map((s) => s.trim())
      .filter(Boolean),
    systemPrompt: body,
    file,
  }
}

export function loadRoles(lang: Language): RoleCard[] {
  const modules = lang === 'zh-CN' ? zhModules : enModules
  const roles: RoleCard[] = []
  for (const [file, raw] of Object.entries(modules)) {
    const role = parseRole(file, raw)
    if (role) roles.push(role)
  }
  return roles.sort((a, b) => a.id.localeCompare(b.id))
}
