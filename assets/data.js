/* AI 模型价格数据（美元 / 每 100 万 tokens）
 * 数据整理自各家官方定价页与公开文档，仅作参考。
 * 字段：
 *   name        模型名称
 *   provider    提供方
 *   category    flagship(旗舰) / reasoning(推理) / lite(轻量) / open(开源权重)
 *   input       输入价格 $
 *   output      输出价格 $
 *   cached      缓存输入价格 $（可选）
 *   context     上下文窗口（tokens）
 *   vision      是否支持图像输入
 *   note        备注
 *   official    是否为官方直营定价（false = 第三方托管参考价）
 */
window.AI_MODEL_DATA = {
  updated: '2025-12',
  rate: 7.2, // 美元 -> 人民币换算汇率（参考值）
  models: [
    // ───────────── OpenAI ─────────────
    { name: 'GPT-5', provider: 'OpenAI', category: 'flagship', input: 1.25, output: 10, cached: 0.125, context: 400000, vision: true, note: '统一推理模型，可调 reasoning_effort', official: true },
    { name: 'GPT-5 mini', provider: 'OpenAI', category: 'lite', input: 0.25, output: 2, cached: 0.025, context: 400000, vision: true, note: '日常任务性价比首选', official: true },
    { name: 'GPT-5 nano', provider: 'OpenAI', category: 'lite', input: 0.05, output: 0.4, cached: 0.005, context: 400000, vision: true, note: '最低延迟的轻量模型', official: true },
    { name: 'GPT-4.1', provider: 'OpenAI', category: 'flagship', input: 2, output: 8, cached: 0.5, context: 1047576, vision: true, note: '超长上下文与代码能力', official: true },
    { name: 'GPT-4.1 mini', provider: 'OpenAI', category: 'lite', input: 0.4, output: 1.6, cached: 0.1, context: 1047576, vision: true, note: '', official: true },
    { name: 'GPT-4.1 nano', provider: 'OpenAI', category: 'lite', input: 0.1, output: 0.4, cached: 0.025, context: 1047576, vision: true, note: '', official: true },
    { name: 'o3', provider: 'OpenAI', category: 'reasoning', input: 2, output: 8, cached: 0.5, context: 200000, vision: true, note: '复杂推理，支持工具调用', official: true },
    { name: 'o4-mini', provider: 'OpenAI', category: 'reasoning', input: 1.1, output: 4.4, cached: 0.275, context: 200000, vision: true, note: '轻量推理模型', official: true },
    { name: 'GPT-4o', provider: 'OpenAI', category: 'flagship', input: 2.5, output: 10, cached: 1.25, context: 128000, vision: true, note: '多模态旗舰（上一代）', official: true },
    { name: 'GPT-4o mini', provider: 'OpenAI', category: 'lite', input: 0.15, output: 0.6, cached: 0.075, context: 128000, vision: true, note: '', official: true },
    { name: 'gpt-oss-120b', provider: 'OpenAI', category: 'open', input: 0.15, output: 0.6, context: 131072, vision: false, note: '开源权重，第三方托管参考价', official: false },
    { name: 'gpt-oss-20b', provider: 'OpenAI', category: 'open', input: 0.05, output: 0.2, context: 131072, vision: false, note: '开源权重，可本地部署', official: false },

    // ───────────── Anthropic ─────────────
    { name: 'Claude Opus 4.1', provider: 'Anthropic', category: 'flagship', input: 15, output: 75, cached: 1.5, context: 200000, vision: true, note: '最强编码与长程代理能力', official: true },
    { name: 'Claude Opus 4', provider: 'Anthropic', category: 'flagship', input: 15, output: 75, cached: 1.5, context: 200000, vision: true, note: '', official: true },
    { name: 'Claude Sonnet 4.5', provider: 'Anthropic', category: 'flagship', input: 3, output: 15, cached: 0.3, context: 200000, vision: true, note: '1M 上下文需申请 beta，长期 >200K 加价', official: true },
    { name: 'Claude Sonnet 4', provider: 'Anthropic', category: 'flagship', input: 3, output: 15, cached: 0.3, context: 200000, vision: true, note: '', official: true },
    { name: 'Claude 3.7 Sonnet', provider: 'Anthropic', category: 'reasoning', input: 3, output: 15, cached: 0.3, context: 200000, vision: true, note: '混合推理模式', official: true },
    { name: 'Claude 3.5 Haiku', provider: 'Anthropic', category: 'lite', input: 0.8, output: 4, cached: 0.08, context: 200000, vision: true, note: '', official: true },

    // ───────────── Google ─────────────
    { name: 'Gemini 2.5 Pro', provider: 'Google', category: 'flagship', input: 1.25, output: 10, cached: 0.31, context: 1048576, vision: true, note: '≤200K 上下文价格，超出后翻倍', official: true },
    { name: 'Gemini 2.5 Flash', provider: 'Google', category: 'flagship', input: 0.3, output: 2.5, cached: 0.075, context: 1048576, vision: true, note: '推理预算可调的性价比之王', official: true },
    { name: 'Gemini 2.5 Flash-Lite', provider: 'Google', category: 'lite', input: 0.1, output: 0.4, cached: 0.025, context: 1048576, vision: true, note: '', official: true },
    { name: 'Gemini 2.0 Flash', provider: 'Google', category: 'lite', input: 0.1, output: 0.4, cached: 0.025, context: 1048576, vision: true, note: '上一代 Flash', official: true },

    // ───────────── xAI ─────────────
    { name: 'Grok 4', provider: 'xAI', category: 'reasoning', input: 3, output: 15, cached: 0.75, context: 256000, vision: true, note: '支持实时搜索', official: true },
    { name: 'Grok 3', provider: 'xAI', category: 'flagship', input: 3, output: 15, cached: 0.75, context: 131072, vision: true, note: '', official: true },
    { name: 'Grok 3 mini', provider: 'xAI', category: 'lite', input: 0.3, output: 0.5, context: 131072, vision: true, note: '', official: true },
    { name: 'Grok Code Fast 1', provider: 'xAI', category: 'lite', input: 0.2, output: 1.5, cached: 0.02, context: 256000, vision: false, note: '主打快速编码', official: true },

    // ───────────── DeepSeek ─────────────
    { name: 'DeepSeek-V3.2-Exp', provider: 'DeepSeek', category: 'flagship', input: 0.28, output: 0.42, cached: 0.028, context: 163840, vision: false, note: '稀疏注意力，价格大幅下调', official: true },
    { name: 'DeepSeek-R1', provider: 'DeepSeek', category: 'reasoning', input: 0.55, output: 2.19, cached: 0.14, context: 163840, vision: false, note: '开源推理模型标杆', official: true },
    { name: 'DeepSeek-V3', provider: 'DeepSeek', category: 'flagship', input: 0.27, output: 1.1, cached: 0.07, context: 163840, vision: false, note: '', official: true },

    // ───────────── 阿里通义千问 ─────────────
    { name: 'Qwen3-Max', provider: '阿里云', category: 'flagship', input: 1.2, output: 6, cached: 0.24, context: 262144, vision: false, note: '千问系列最强旗舰', official: true },
    { name: 'Qwen3-Coder-Plus', provider: '阿里云', category: 'flagship', input: 1, output: 5, context: 262144, vision: false, note: '代码专用模型', official: true },
    { name: 'Qwen-Plus', provider: '阿里云', category: 'lite', input: 0.4, output: 1.2, context: 131072, vision: true, note: '', official: true },
    { name: 'Qwen-Turbo', provider: '阿里云', category: 'lite', input: 0.05, output: 0.2, context: 1000000, vision: false, note: '超低价与百万上下文', official: true },
    { name: 'Qwen3-235B-A22B', provider: '阿里云', category: 'open', input: 0.2, output: 0.6, context: 262144, vision: false, note: '开源权重 MoE，第三方托管参考价', official: false },

    // ───────────── 月之暗面 ─────────────
    { name: 'Kimi K2 Thinking', provider: '月之暗面', category: 'reasoning', input: 0.6, output: 2.5, cached: 0.15, context: 262144, vision: false, note: '长程思考与工具调用', official: true },
    { name: 'Kimi K2', provider: '月之暗面', category: 'open', input: 0.6, output: 2.5, cached: 0.15, context: 262144, vision: false, note: '万亿参数开源模型', official: true },
    { name: 'Kimi K2 Turbo', provider: '月之暗面', category: 'flagship', input: 1.15, output: 8, context: 262144, vision: false, note: '高吞吐版本', official: true },

    // ───────────── 智谱 AI ─────────────
    { name: 'GLM-4.6', provider: '智谱 AI', category: 'flagship', input: 0.6, output: 2.2, cached: 0.11, context: 204800, vision: false, note: '编码与代理能力强化', official: true },
    { name: 'GLM-4.5', provider: '智谱 AI', category: 'flagship', input: 0.6, output: 2.2, cached: 0.11, context: 131072, vision: false, note: '', official: true },
    { name: 'GLM-4.5-Air', provider: '智谱 AI', category: 'lite', input: 0.2, output: 1.1, cached: 0.03, context: 131072, vision: false, note: '', official: true },
    { name: 'GLM-4.5-Flash', provider: '智谱 AI', category: 'lite', input: 0, output: 0, context: 131072, vision: false, note: '完全免费开放', official: true },

    // ───────────── MiniMax ─────────────
    { name: 'MiniMax M2', provider: 'MiniMax', category: 'flagship', input: 0.3, output: 1.2, cached: 0.03, context: 204800, vision: false, note: '面向代理任务的低成本模型', official: true },
    { name: 'MiniMax M1', provider: 'MiniMax', category: 'reasoning', input: 0.4, output: 2.2, context: 1000000, vision: false, note: '百万上下文推理', official: true },

    // ───────────── Meta Llama ─────────────
    { name: 'Llama 4 Maverick', provider: 'Meta', category: 'open', input: 0.27, output: 0.85, context: 1000000, vision: true, note: '开源权重，第三方托管参考价', official: false },
    { name: 'Llama 4 Scout', provider: 'Meta', category: 'open', input: 0.08, output: 0.3, context: 1000000, vision: true, note: '开源权重，超长上下文', official: false },
    { name: 'Llama 3.3 70B', provider: 'Meta', category: 'open', input: 0.23, output: 0.4, context: 131072, vision: false, note: '开源权重，第三方托管参考价', official: false },

    // ───────────── Mistral ─────────────
    { name: 'Mistral Large 2.1', provider: 'Mistral', category: 'flagship', input: 2, output: 6, context: 131072, vision: false, note: '', official: true },
    { name: 'Mistral Medium 3', provider: 'Mistral', category: 'flagship', input: 0.4, output: 2, context: 131072, vision: true, note: '', official: true },
    { name: 'Magistral Medium', provider: 'Mistral', category: 'reasoning', input: 0.5, output: 1.5, context: 131072, vision: false, note: '欧洲系推理模型', official: true },
    { name: 'Codestral', provider: 'Mistral', category: 'lite', input: 0.3, output: 0.9, context: 262144, vision: false, note: '代码补全专用', official: true },

    // ───────────── Cohere ─────────────
    { name: 'Command A', provider: 'Cohere', category: 'flagship', input: 2.5, output: 10, context: 256000, vision: false, note: '企业级 RAG 场景', official: true },
    { name: 'Command R+', provider: 'Cohere', category: 'flagship', input: 2.5, output: 10, context: 128000, vision: false, note: '', official: true },
    { name: 'Command R7B', provider: 'Cohere', category: 'lite', input: 0.0375, output: 0.15, context: 128000, vision: false, note: '', official: true },

    // ───────────── Amazon ─────────────
    { name: 'Nova Premier', provider: 'Amazon', category: 'flagship', input: 2.5, output: 12.5, context: 1000000, vision: true, note: '', official: true },
    { name: 'Nova Pro', provider: 'Amazon', category: 'flagship', input: 0.8, output: 3.2, context: 300000, vision: true, note: '', official: true },
    { name: 'Nova Lite', provider: 'Amazon', category: 'lite', input: 0.06, output: 0.24, context: 300000, vision: true, note: '', official: true },
    { name: 'Nova Micro', provider: 'Amazon', category: 'lite', input: 0.035, output: 0.14, context: 128000, vision: false, note: '纯文本极低价', official: true },

    // ───────────── Perplexity ─────────────
    { name: 'Sonar', provider: 'Perplexity', category: 'lite', input: 1, output: 1, context: 127072, vision: false, note: '带实时联网检索', official: true },
    { name: 'Sonar Pro', provider: 'Perplexity', category: 'flagship', input: 3, output: 15, context: 200000, vision: false, note: '深度检索引用', official: true },
    { name: 'Sonar Reasoning Pro', provider: 'Perplexity', category: 'reasoning', input: 2, output: 8, context: 127072, vision: false, note: '', official: true },

    // ───────────── 微软 ─────────────
    { name: 'Phi-4', provider: 'Microsoft', category: 'open', input: 0.07, output: 0.14, context: 16384, vision: false, note: '小参数开源模型', official: false },
    { name: 'Phi-4-reasoning', provider: 'Microsoft', category: 'open', input: 0.2, output: 0.8, context: 32768, vision: false, note: '开源权重，第三方托管参考价', official: false },

    // ───────────── 国内厂商 ─────────────
    { name: 'ERNIE 4.5 Turbo', provider: '百度', category: 'flagship', input: 0.11, output: 0.44, context: 131072, vision: true, note: '原价 ¥0.8 / ¥3.2 每百万 tokens', official: true },
    { name: 'Doubao 1.6', provider: '字节跳动', category: 'flagship', input: 0.11, output: 1.11, context: 262144, vision: true, note: '原价 ¥0.8 / ¥8 每百万 tokens', official: true },
    { name: 'Hunyuan T1', provider: '腾讯', category: 'reasoning', input: 0.14, output: 0.56, context: 131072, vision: false, note: '原价 ¥1 / ¥4 每百万 tokens', official: true }
  ]
};
