import type { Seat } from '../types'

// OpenAI 兼容聊天接口客户端：只调官方 API，不做任何网页抓取。
// 先走流式（SSE）；流式失败时，调用方可以降级为演示或报错，不静默造假。

export interface LlmRequest {
  seat: Seat
  /** 发给模型的完整历史（已按该座位的人设拼好 system） */
  messages: { role: 'system' | 'user' | 'assistant'; content: string }[]
  onToken?: (text: string) => void
  signal?: AbortSignal
}

export interface LlmResult {
  content: string
  /** 服务商返回的真实 usage（有就用它，没有就用估算） */
  usage?: { prompt_tokens?: number; completion_tokens?: number }
}

function endpoint(baseURL: string): string {
  return `${baseURL.replace(/\/$/, '')}/chat/completions`
}

export async function chatCompletions(req: LlmRequest): Promise<LlmResult> {
  const { seat } = req
  if (!seat.baseURL) throw new Error('该座位没有填接口地址（baseURL）')
  if (!seat.apiKey && seat.providerId !== 'ollama') {
    throw new Error(`座位「${seat.name}」没有填 API Key，请在座位编辑器里填写，或打开演示模式`)
  }
  const res = await fetch(endpoint(seat.baseURL), {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(seat.apiKey ? { Authorization: `Bearer ${seat.apiKey}` } : {}),
    },
    body: JSON.stringify({
      model: seat.model,
      messages: req.messages,
      temperature: seat.temperature,
      top_p: seat.topP,
      stream: true,
    }),
    signal: req.signal,
  })
  if (!res.ok || !res.body) {
    const text = await res.text().catch(() => '')
    throw new Error(`调用 ${seat.providerLabel} / ${seat.model} 失败（${res.status}）：${text.slice(0, 200) || res.statusText}`)
  }

  const reader = res.body.getReader()
  const decoder = new TextDecoder()
  let content = ''
  let usage: LlmResult['usage']
  let buffer = ''
  // SSE 解析：按行读 data: {...}，遇到 [DONE] 结束
  for (;;) {
    const { done, value } = await reader.read()
    if (done) break
    buffer += decoder.decode(value, { stream: true })
    const lines = buffer.split('\n')
    buffer = lines.pop() ?? ''
    for (const line of lines) {
      const trimmed = line.trim()
      if (!trimmed.startsWith('data:')) continue
      const data = trimmed.slice(5).trim()
      if (data === '[DONE]') continue
      try {
        const json = JSON.parse(data)
        const delta = json.choices?.[0]?.delta?.content ?? json.choices?.[0]?.message?.content ?? ''
        if (delta) {
          content += delta
          req.onToken?.(delta)
        }
        if (json.usage) usage = json.usage
      } catch {
        // 忽略无法解析的行（心跳、注释等）
      }
    }
  }
  if (!content) throw new Error(`座位「${seat.name}」没有返回内容，请检查模型 id 是否正确`)
  return { content, usage }
}

/** 非流式兜底：某些兼容网关不支持 stream 时用 */
export async function chatCompletionsOnce(req: LlmRequest): Promise<LlmResult> {
  const { seat } = req
  const res = await fetch(endpoint(seat.baseURL), {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(seat.apiKey ? { Authorization: `Bearer ${seat.apiKey}` } : {}),
    },
    body: JSON.stringify({
      model: seat.model,
      messages: req.messages,
      temperature: seat.temperature,
      top_p: seat.topP,
      stream: false,
    }),
    signal: req.signal,
  })
  if (!res.ok) throw new Error(`调用失败（${res.status}）`)
  const json = await res.json()
  return { content: json.choices?.[0]?.message?.content ?? '', usage: json.usage }
}
