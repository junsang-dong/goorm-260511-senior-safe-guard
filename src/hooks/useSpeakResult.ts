import { useCallback } from 'react'
import type { AnalyzeResponse } from '../types/analysis'
import { riskLevelLabel } from '../utils/riskLabels'

export function useSpeakResult() {
  const speak = useCallback((result: AnalyzeResponse) => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return

    const level = riskLevelLabel(result.riskLevel)
    const cats = result.category.join(', ')
    const text = `위험도는 ${level}입니다. ${cats}. ${result.recommendation}`

    window.speechSynthesis.cancel()
    const u = new SpeechSynthesisUtterance(text)
    u.lang = 'ko-KR'
    u.rate = 0.92
    window.speechSynthesis.speak(u)
  }, [])

  const stop = useCallback(() => {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel()
    }
  }, [])

  return { speak, stop }
}
