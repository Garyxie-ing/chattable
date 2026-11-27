// 费用表：单位 元 / 每百万 tokens。
// ⚠️ 价格是约数、会变，仅供估算。请以各服务商官网为准；
// 想改价格直接改这张表，不用动聊天逻辑。
export interface PriceRow {
  model: string
  inputPerMillion: number // 输入
  outputPerMillion: number // 输出
}

export const PRICE_TABLE: PriceRow[] = [
  { model: 'deepseek-chat', inputPerMillion: 2, outputPerMillion: 8 },
  { model: 'deepseek-reasoner', inputPerMillion: 4, outputPerMillion: 16 },
  { model: 'qwen-plus', inputPerMillion: 4, outputPerMillion: 12 },
  { model: 'qwen-turbo', inputPerMillion: 0.3, outputPerMillion: 1.2 },
  { model: 'qwen-max', inputPerMillion: 20, outputPerMillion: 60 },
  { model: 'glm-4-flash', inputPerMillion: 0.1, outputPerMillion: 0.1 },
  { model: 'glm-4-plus', inputPerMillion: 20, outputPerMillion: 60 },
  { model: 'kimi-k2', inputPerMillion: 4, outputPerMillion: 16 },
  { model: 'gpt-4o-mini', inputPerMillion: 1.1, outputPerMillion: 4.4 },
  { model: 'gemini-2.5-flash', inputPerMillion: 2.2, outputPerMillion: 7.2 },
]

/** 未知模型按这个默认价估算，并在界面上标注“按默认价估算” */
export const DEFAULT_PRICE: PriceRow = {
  model: '默认',
  inputPerMillion: 4,
  outputPerMillion: 12,
}

export function priceFor(model: string): PriceRow {
  const hit = PRICE_TABLE.find((p) => model.toLowerCase().includes(p.model.toLowerCase()))
  return hit ?? DEFAULT_PRICE
}

export function costFor(model: string, tokensIn: number, tokensOut: number): number {
  const p = priceFor(model)
  return (tokensIn * p.inputPerMillion + tokensOut * p.outputPerMillion) / 1_000_000
}
