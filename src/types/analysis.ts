export type RiskLevel = 'SAFE' | 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'

export interface AnalyzeResponse {
  riskLevel: RiskLevel
  category: string[]
  reason: string[]
  recommendation: string
}

export interface AnalyzeRequest {
  message: string
}
