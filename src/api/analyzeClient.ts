import { z } from 'zod'
import type { AnalyzeResponse } from '../types/analysis'
import { mockAnalyze } from '../utils/mockAnalyze'

const responseSchema = z.object({
  riskLevel: z.enum(['SAFE', 'LOW', 'MEDIUM', 'HIGH', 'CRITICAL']),
  category: z.array(z.string()),
  reason: z.array(z.string()),
  recommendation: z.string(),
})

export async function analyzeMessage(message: string): Promise<AnalyzeResponse> {
  const trimmed = message.trim()
  if (trimmed.length === 0) {
    throw new Error('메시지를 입력해 주세요.')
  }
  if (trimmed.length > 4000) {
    throw new Error('메시지가 너무 깁니다. 4000자 이내로 줄여 주세요.')
  }

  if (import.meta.env.VITE_MOCK_AI === '1') {
    return mockAnalyze(trimmed)
  }

  const res = await fetch('/api/analyze', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message: trimmed }),
  })

  const json: unknown = await res.json().catch(() => null)
  if (!res.ok) {
    const err =
      json && typeof json === 'object' && 'error' in json
        ? String((json as { error: unknown }).error)
        : `서버 오류 (${res.status})`
    throw new Error(err)
  }

  const parsed = responseSchema.safeParse(json)
  if (!parsed.success) {
    throw new Error('분석 결과를 읽는 데 실패했습니다.')
  }
  return parsed.data
}
