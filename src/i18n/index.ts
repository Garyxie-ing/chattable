import { enUS } from './en-US'
import { zhCN } from './zh-CN'
import type { Translation } from './types'

export type { Translation } from './types'
export type Language = 'zh-CN' | 'en-US'

export const LANGUAGES: { id: Language; label: string }[] = [
  { id: 'zh-CN', label: '中文' },
  { id: 'en-US', label: 'English' },
]

export const translations: Record<Language, Translation> = {
  'zh-CN': zhCN,
  'en-US': enUS,
}

const STORAGE_KEY = 'chattable.language.v1'

/** 默认语言跟浏览器语言：浏览器是中文就中文，否则英文。 */
export function detectLanguage(): Language {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'zh-CN' || saved === 'en-US') return saved
  } catch {
    // 忽略存储不可用的情况
  }
  if (typeof navigator !== 'undefined') {
    const lang = (navigator.language || '').toLowerCase()
    if (lang.startsWith('zh')) return 'zh-CN'
  }
  return 'en-US'
}

export function saveLanguage(lang: Language): void {
  try {
    localStorage.setItem(STORAGE_KEY, lang)
  } catch {
    // 忽略存储不可用的情况
  }
}
