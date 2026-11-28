import type { Language } from '../i18n'
import type { Seat } from '../types'

// 演示模式：不用 Key 也能试玩。
// 回复是按人设生成的演示内容，会明确标注，绝不假装是真实模型输出。
// 切换语言后，演示回复也跟着换语言。

const zhTemplates = [
  '（演示）我是{name}。你刚才说“{snippet}”，我的看法是：先抓主要矛盾，再动手。需要我展开讲讲吗？',
  '（演示）{name}来接一句：这件事可以拆成三步，先做最关键的那一步，剩下的边做边调整。',
  '（演示）按我的人设，我会先挑一个最值得较真的点：{snippet}——这里值得多想一步。',
  '（演示）{name}的建议是：别急着下结论，把已知条件列出来，再看缺什么。',
  '（演示）{name}想先问一个问题：关于“{snippet}”，你最想达到的结果是什么？目标清楚了，路径自然会收窄。',
  '（演示）我是{name}。“{snippet}”这个点我会先做个小实验验证，再决定要不要投入更多时间。',
  '（演示）{name}的看法：先找出这件事里最容易出错的一环，把它兜住，其他部分就好办了。',
]
const enTemplates = [
  '(Demo) This is {name}. On “{snippet}”: start with the core problem, then act. Want me to go deeper?',
  '(Demo) {name} here: split it into three steps, do the most important one first, and adjust as you go.',
  '(Demo) In character, I would press on one point first: {snippet} — that part deserves a second look.',
  '(Demo) {name} suggests: do not rush to a verdict. List what is known first, then see what is missing.',
  '(Demo) {name} would ask one question first: on “{snippet}”, what result do you most want? Once the goal is clear, the path narrows by itself.',
  '(Demo) This is {name}. For “{snippet}”, I would run a small experiment first, then decide whether it deserves more time.',
  '(Demo) {name}\'s view: find the step most likely to go wrong, cover it first, and the rest gets easier.',
]

function hash(text: string): number {
  let h = 0
  for (let i = 0; i < text.length; i++) h = (h * 31 + text.charCodeAt(i)) >>> 0
  return h
}

export function demoReply(seat: Seat, userText: string, lang: Language, round = 0): string {
  const templates = lang === 'zh-CN' ? zhTemplates : enTemplates
  const snippet = userText.trim().slice(0, 24) || (lang === 'zh-CN' ? '这个话题' : 'this topic')
  const idx = (hash(userText + seat.id) + round) % templates.length
  return templates[idx].split('{name}').join(seat.name).split('{snippet}').join(snippet)
}

export function demoChairSummary(seatNames: string[], lang: Language): string {
  if (lang === 'zh-CN') {
    return `（演示）主席汇总：${seatNames.join('、')}都发过言了。共识是先做最关键的一步，分歧主要在先后顺序上。建议下一步：把分歧点列出来，逐个验证。`
  }
  return `(Demo) Chair summary: ${seatNames.join(', ')} have all spoken. The consensus is to tackle the most important step first; the main disagreement is about ordering. Next step: list the open points and verify them one by one.`
}
