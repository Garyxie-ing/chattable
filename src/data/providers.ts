import type { ProviderPreset } from '../types'

// 服务商预设：全部走 OpenAI 兼容的 /chat/completions 协议。
// 注意：Claude（Anthropic）原生接口不是 OpenAI 兼容协议，
// 本 MVP 不直接调 api.anthropic.com；要用 Claude 请走 OpenRouter
// 或其他 OpenAI 兼容网关，在“自定义服务商”里填网关地址。
// Gemini 有 OpenAI 兼容端点，可直接用。
export const PROVIDER_PRESETS: ProviderPreset[] = [
  {
    id: 'deepseek',
    label: 'DeepSeek',
    baseURL: 'https://api.deepseek.com/v1',
    models: ['deepseek-chat', 'deepseek-reasoner'],
    keyUrl: 'https://platform.deepseek.com',
    requiresKey: true,
    note: '便宜大碗，默认推荐。',
  },
  {
    id: 'qwen',
    label: 'Qwen 通义千问',
    baseURL: 'https://dashscope.aliyuncs.com/compatible-mode/v1',
    models: ['qwen-plus', 'qwen-turbo', 'qwen-max'],
    keyUrl: 'https://bailian.console.aliyun.com',
    requiresKey: true,
    note: '阿里云百炼 OpenAI 兼容模式。',
  },
  {
    id: 'glm',
    label: 'GLM 智谱',
    baseURL: 'https://open.bigmodel.cn/api/paas/v4',
    models: ['glm-4-flash', 'glm-4-plus', 'glm-4-air'],
    keyUrl: 'https://open.bigmodel.cn',
    requiresKey: true,
    note: 'glm-4-flash 有免费额度，适合先玩。',
  },
  {
    id: 'kimi',
    label: 'Kimi',
    baseURL: 'https://api.moonshot.cn/v1',
    models: ['kimi-k2', 'moonshot-v1-8k', 'moonshot-v1-32k'],
    keyUrl: 'https://platform.moonshot.cn',
    requiresKey: true,
    note: '长上下文见长。',
  },
  {
    id: 'doubao',
    label: 'Doubao 豆包',
    baseURL: 'https://ark.cn-beijing.volces.com/api/v3',
    models: ['doubao-seed-1-6-251015'],
    keyUrl: 'https://console.volcengine.com/ark',
    requiresKey: true,
    note: '火山方舟：模型 id 请填你自己的接入点（Endpoint ID），上面只是示例。',
  },
  {
    id: 'openai',
    label: 'OpenAI',
    baseURL: 'https://api.openai.com/v1',
    models: ['gpt-4o-mini', 'gpt-4o', 'gpt-5-mini'],
    keyUrl: 'https://platform.openai.com',
    requiresKey: true,
    note: '国内直连不稳定，仅作可选项。',
  },
  {
    id: 'gemini',
    label: 'Gemini',
    baseURL: 'https://generativelanguage.googleapis.com/v1beta/openai/',
    models: ['gemini-2.5-flash', 'gemini-2.5-pro'],
    keyUrl: 'https://aistudio.google.com',
    requiresKey: true,
    note: 'Google 的 OpenAI 兼容端点。',
  },
  {
    id: 'ollama',
    label: 'Ollama（本地）',
    baseURL: 'http://localhost:11434/v1',
    models: ['qwen3:8b', 'deepseek-r1:8b', 'llama3.1:8b'],
    keyUrl: '',
    requiresKey: false,
    note: '0 成本，不用 Key。先在本地跑 ollama serve，再把模型名改成你已拉取的。',
  },
  {
    id: 'openrouter',
    label: 'OpenRouter',
    baseURL: 'https://openrouter.ai/api/v1',
    models: ['anthropic/claude-sonnet-4', 'openai/gpt-4o-mini', 'deepseek/deepseek-chat'],
    keyUrl: 'https://openrouter.ai',
    requiresKey: true,
    note: '一个 Key 接几十家模型，包括 Claude。想用 Claude 又不想折腾网关，选这个。',
  },
  {
    id: 'custom',
    label: '自定义服务商',
    baseURL: '',
    models: [],
    keyUrl: '',
    requiresKey: true,
    note: '任何 OpenAI 兼容接口：自己填 baseURL 和模型 id 就能坐上桌。',
  },
]

export function getProvider(id: string): ProviderPreset {
  return PROVIDER_PRESETS.find((p) => p.id === id) ?? PROVIDER_PRESETS[PROVIDER_PRESETS.length - 1]
}
