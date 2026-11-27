// ChatTable 核心类型
// 座位（Seat）就是桌上的一位 AI：模型 + 人设 + 说话意愿，全部可自定义。

export type ChatMode = 'free' | 'compare' | 'debate'

export interface Seat {
  id: string
  /** 显示名，例如“毒舌程序员” */
  name: string
  /** 头像 emoji，例如 💻 */
  emoji: string
  /** 头像底色 */
  color: string
  /** 服务商预设 id，例如 deepseek / qwen / custom */
  providerId: string
  /** 服务商显示名 */
  providerLabel: string
  /** OpenAI 兼容接口地址，例如 https://api.deepseek.com/v1 */
  baseURL: string
  /** 模型 id，例如 deepseek-chat */
  model: string
  /**
   * API Key。只保存在浏览器 localStorage，
   * 只发给上面这个 baseURL 对应的服务商，绝不发给 ChatTable 自己的服务器
   * ——因为 ChatTable 根本没有自己的服务器。
   */
  apiKey: string
  /** 人设 / system prompt */
  systemPrompt: string
  temperature: number
  topP: number
  /** 是否在桌上（关闭 = 不参与本场） */
  enabled: boolean
  /** 是否禁言 */
  muted: boolean
  /** 说话意愿 0-100：越高越爱接话 */
  willingness: number
  /** 关键词：消息里出现这些词时，该座位更愿意接话 */
  keywords: string[]
}

export interface ChatMessage {
  id: string
  role: 'user' | 'seat' | 'system'
  seatId?: string
  seatName?: string
  seatEmoji?: string
  seatColor?: string
  model?: string
  content: string
  /** 估算 token 数（见 src/lib/cost.ts，明确标注为估算） */
  tokensIn?: number
  tokensOut?: number
  /** 估算费用（元） */
  cost?: number
  timestamp: number
  /** 流式进行中 */
  streaming?: boolean
  error?: string
}

/** 角色卡：roles/*.md 解析后的结果 */
export interface RoleCard {
  id: string
  name: string
  emoji: string
  color: string
  providerId: string
  providerLabel: string
  baseURL: string
  model: string
  temperature: number
  topP: number
  willingness: number
  keywords: string[]
  /** 人设提示词（md 文件正文） */
  systemPrompt: string
  file: string
}

export interface ProviderPreset {
  id: string
  label: string
  baseURL: string
  models: string[]
  /** 申请 Key 的地址（只做展示） */
  keyUrl: string
  /** 是否需要 Key（Ollama 本地模型不需要） */
  requiresKey: boolean
  note: string
}
