import { create } from 'zustand'
import type { AnalyzeResponse } from '../types/analysis'

interface AnalysisState {
  message: string
  result: AnalyzeResponse | null
  loading: boolean
  error: string | null
  setMessage: (value: string) => void
  setLoading: (value: boolean) => void
  setResult: (value: AnalyzeResponse | null) => void
  setError: (value: string | null) => void
  reset: () => void
}

export const useAnalysisStore = create<AnalysisState>((set) => ({
  message: '',
  result: null,
  loading: false,
  error: null,
  setMessage: (value) => set({ message: value }),
  setLoading: (value) => set({ loading: value }),
  setResult: (value) => set({ result: value, error: null }),
  setError: (value) => set({ error: value, result: null }),
  reset: () =>
    set({
      message: '',
      result: null,
      loading: false,
      error: null,
    }),
}))
