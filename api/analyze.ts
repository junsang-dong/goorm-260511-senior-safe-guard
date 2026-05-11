import type { VercelRequest, VercelResponse } from '@vercel/node'
import OpenAI from 'openai'
import { z } from 'zod'
import { SYSTEM_PROMPT } from '../lib/analysisPrompt'

const bodySchema = z.object({
  message: z.string().min(1).max(4000),
})

const resultSchema = z.object({
  riskLevel: z.enum(['SAFE', 'LOW', 'MEDIUM', 'HIGH', 'CRITICAL']),
  category: z.array(z.string()),
  reason: z.array(z.string()),
  recommendation: z.string(),
})

function tryParseJson(raw: string): unknown {
  const trimmed = raw.trim()
  try {
    return JSON.parse(trimmed) as unknown
  } catch {
    const fence = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i)
    if (fence?.[1]) {
      return JSON.parse(fence[1].trim()) as unknown
    }
    throw new Error('invalid json')
  }
}

export default async function handler(
  req: VercelRequest,
  res: VercelResponse,
): Promise<void> {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' })
    return
  }

  const parsedBody = bodySchema.safeParse(req.body)
  if (!parsedBody.success) {
    res.status(400).json({ error: '메시지를 확인해 주세요. (최대 4000자)' })
    return
  }

  const apiKey = process.env.OPENAI_API_KEY
  if (!apiKey) {
    res.status(500).json({ error: '서버에 API 키가 설정되지 않았습니다.' })
    return
  }

  const model = process.env.OPENAI_MODEL ?? 'gpt-4.1-mini'
  const client = new OpenAI({ apiKey })

  try {
    const completion = await client.chat.completions.create({
      model,
      temperature: 0.2,
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        {
          role: 'user',
          content: `다음 메시지를 분석하세요:\n\n${parsedBody.data.message}`,
        },
      ],
    })

    const content = completion.choices[0]?.message?.content
    if (!content) {
      res.status(502).json({ error: 'AI 응답이 비어 있습니다.' })
      return
    }

    let data: unknown
    try {
      data = tryParseJson(content)
    } catch {
      res.status(502).json({ error: 'AI 응답을 해석하지 못했습니다.' })
      return
    }

    const validated = resultSchema.safeParse(data)
    if (!validated.success) {
      res.status(502).json({ error: 'AI 응답 형식이 올바르지 않습니다.' })
      return
    }

    res.status(200).json(validated.data)
  } catch (e) {
    const message = e instanceof Error ? e.message : '알 수 없는 오류'
    res.status(500).json({ error: message })
  }
}
