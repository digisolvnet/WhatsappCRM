import type { GenerateArgs, GenerateResult } from '../types'

export async function generateGemini(args: GenerateArgs): Promise<GenerateResult> {
  const model = args.model || 'gemini-3.5-flash-lite'
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:generateContent?key=${encodeURIComponent(args.apiKey)}`

  const contents = args.messages.map((m, idx) => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [
      {
        text:
          idx === 0 && args.system && m.role !== 'assistant'
            ? `[Business Instructions — Follow Strictly]\n${args.system}\n\nCustomer Message: ${m.content}`
            : m.content,
      },
    ],
  }))

  const body: Record<string, unknown> = {
    contents,
    generationConfig: {
      maxOutputTokens: args.maxTokens,
      temperature: args.temperature ?? 0.4,
    },
  }

  if (args.system) {
    body.systemInstruction = {
      parts: [{ text: args.system }],
    }
  }

  let res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(10000),
  })

  if (res.status === 503 || res.status === 404) {
    const fallbackUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(
      args.apiKey
    )}`
    res = await fetch(fallbackUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(10000),
    })
  }

  if (!res.ok) {
    const errBody = await res.json().catch(() => ({}))
    const msg = errBody?.error?.message || `Gemini API error (${res.status})`
    throw new Error(msg)
  }

  const data = await res.json()
  const text =
    data?.candidates?.[0]?.content?.parts
      ?.map((p: any) => p.text)
      .filter(Boolean)
      .join('') || ''

  const usage = data?.usageMetadata
  return {
    text,
    usage: {
      inputTokens: usage?.promptTokenCount ?? 0,
      outputTokens: usage?.candidatesTokenCount ?? 0,
    },
  }
}
