// Token / 费用估算。明确标注：这是估算，不是账单。
// 中文按约 1 字 ≈ 1 token、英文按约 4 字符 ≈ 1 token 估算。
// 真实 token 数以服务商返回的 usage 为准（流式接口返回时优先用真实值）。

export function estimateTokens(text: string): number {
  let cjk = 0
  for (const ch of text) {
    if (/[\u4e00-\u9fff\u3400-\u4dbf]/.test(ch)) cjk++
  }
  const rest = text.length - cjk
  return Math.max(1, Math.ceil(cjk * 1 + rest / 4))
}

export function formatCost(yuan: number): string {
  if (yuan === 0) return '¥0'
  if (yuan < 0.01) return `¥${yuan.toFixed(4)}`
  return `¥${yuan.toFixed(2)}`
}
