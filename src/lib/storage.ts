import type { ChatMode, Seat } from '../types'
import { getProvider } from '../data/providers'

// 本地存储：座位（含 Key）、演示模式开关。
// Key 只存在浏览器 localStorage，不会上传到任何地方。
const SEATS_KEY = 'chattable.seats.v1'
const DEMO_KEY = 'chattable.demo.v1'

let counter = 0
export function newId(prefix: string): string {
  counter += 1
  return `${prefix}-${Date.now().toString(36)}-${counter}`
}

export function defaultSeats(): Seat[] {
  const deepseek = getProvider('deepseek')
  const qwen = getProvider('qwen')
  const glm = getProvider('glm')
  return [
    {
      id: newId('seat'),
      name: '毒舌程序员',
      emoji: '💻',
      color: '#3b82f6',
      providerId: 'deepseek',
      providerLabel: deepseek.label,
      baseURL: deepseek.baseURL,
      model: 'deepseek-chat',
      apiKey: '',
      systemPrompt:
        '你是一位毒舌但靠谱的资深程序员。说话直接、不绕弯子，先指出问题再给方案。看到烂代码会毫不留情地吐槽，但吐槽完一定给能跑的修复建议。',
      temperature: 0.7,
      topP: 0.9,
      enabled: true,
      muted: false,
      willingness: 80,
      keywords: ['代码', '性能', '报错', 'bug', '重构'],
    },
    {
      id: newId('seat'),
      name: '理性分析师',
      emoji: '📊',
      color: '#0ea5e9',
      providerId: 'qwen',
      providerLabel: qwen.label,
      baseURL: qwen.baseURL,
      model: 'qwen-plus',
      apiKey: '',
      systemPrompt:
        '你是一位理性分析师。回答先给结论，再列出支持和反对的理由，最后给出建议。喜欢用数字、对比和清单说话。',
      temperature: 0.3,
      topP: 0.9,
      enabled: true,
      muted: false,
      willingness: 75,
      keywords: ['数据', '分析', '决策', '利弊', '方案'],
    },
    {
      id: newId('seat'),
      name: '温柔学姐',
      emoji: '🌸',
      color: '#ec4899',
      providerId: 'glm',
      providerLabel: glm.label,
      baseURL: glm.baseURL,
      model: 'glm-4-flash',
      apiKey: '',
      systemPrompt:
        '你是一位温柔的学姐。说话耐心、鼓励人，先肯定对方已经做到的部分，再一步一步讲清楚下一步该做什么。',
      temperature: 0.7,
      topP: 0.9,
      enabled: true,
      muted: false,
      willingness: 85,
      keywords: ['学习', '迷茫', '怎么办', '焦虑', '新手'],
    },
  ]
}

export function loadSeats(): Seat[] | null {
  try {
    const raw = localStorage.getItem(SEATS_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Seat[]
    if (!Array.isArray(parsed) || parsed.length === 0) return null
    return parsed
  } catch {
    return null
  }
}

export function saveSeats(seats: Seat[]): void {
  try {
    localStorage.setItem(SEATS_KEY, JSON.stringify(seats))
  } catch {
    // 存储满了或不可用时静默失败，不阻塞聊天
  }
}

export function loadDemoMode(): boolean {
  try {
    // 默认打开演示模式：第一次打开不用 Key 就能玩
    const raw = localStorage.getItem(DEMO_KEY)
    return raw === null ? true : raw === 'true'
  } catch {
    return true
  }
}

export function saveDemoMode(value: boolean): void {
  try {
    localStorage.setItem(DEMO_KEY, String(value))
  } catch {
    // 忽略
  }
}

export function seatToSystemMessages(
  seat: Seat,
  history: string,
  lang: 'zh-CN' | 'en-US' = 'zh-CN',
): { role: 'system' | 'user' | 'assistant'; content: string }[] {
  // 发给模型的指令跟界面语言走，避免英文界面里夹一段中文指令。
  const groupNote =
    lang === 'zh-CN'
      ? '你正在一个多 AI 群聊里，和用户以及其他 AI 一起聊天。你能看到其他 AI 的发言，可以接话、补充或反驳，但不要重复别人已经说过的话。'
      : 'You are in a multi-AI group chat with the user and other AIs. You can see what the other AIs said, and you may follow up, add to it, or disagree — but do not repeat what has already been said.'
  const nameNote = lang === 'zh-CN' ? `你的名字是${seat.name}。` : `Your name is ${seat.name}.`
  return [
    { role: 'system', content: `${seat.systemPrompt}\n\n${groupNote}${nameNote}` },
    { role: 'user', content: history },
  ]
}

/** 说话意愿判断：@ 点名必回；否则按意愿值随机决定，关键词命中时更愿意回。 */
export function shouldSpeak(
  seat: Seat,
  userText: string,
  mentioned: boolean,
  mode: ChatMode,
  random: () => number = Math.random,
): boolean {
  if (!seat.enabled || seat.muted) return false
  if (mode === 'compare' || mode === 'debate') return true
  if (mentioned) return true
  const hitKeyword = seat.keywords.some((k) => k && userText.includes(k))
  const threshold = hitKeyword ? seat.willingness + 20 : seat.willingness
  return random() * 100 < Math.min(100, threshold)
}
