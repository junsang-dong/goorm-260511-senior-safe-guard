import type { RiskLevel } from '../types/analysis'

const LABELS: Record<RiskLevel, string> = {
  SAFE: '안전해 보임',
  LOW: '낮음',
  MEDIUM: '주의',
  HIGH: '높음',
  CRITICAL: '매우 높음',
}

export function riskLevelLabel(level: RiskLevel): string {
  return LABELS[level]
}

export function riskPanelClass(level: RiskLevel): string {
  switch (level) {
    case 'SAFE':
      return 'border-emerald-500 bg-emerald-50 text-emerald-950'
    case 'LOW':
      return 'border-teal-400 bg-teal-50 text-teal-950'
    case 'MEDIUM':
      return 'border-amber-500 bg-amber-50 text-amber-950'
    case 'HIGH':
      return 'border-orange-600 bg-orange-50 text-orange-950'
    case 'CRITICAL':
      return 'border-red-600 bg-red-50 text-red-950'
  }
}
