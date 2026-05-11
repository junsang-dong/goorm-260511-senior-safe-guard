import { Volume2, VolumeX } from 'lucide-react'
import { useSpeakResult } from '../hooks/useSpeakResult'
import { useAnalysisStore } from '../store/analysisStore'
import { riskLevelLabel, riskPanelClass } from '../utils/riskLabels'

export function RiskReport() {
  const result = useAnalysisStore((s) => s.result)
  const { speak, stop } = useSpeakResult()

  if (!result) return null

  return (
    <section
      className={`mx-auto mt-6 w-full max-w-2xl rounded-3xl border-4 p-6 text-left shadow-lg ${riskPanelClass(result.riskLevel)}`}
      aria-live="polite"
    >
      <p className="text-center text-xl font-semibold text-slate-800">위험도</p>
      <p className="mt-2 text-center text-4xl font-black tracking-tight sm:text-5xl">
        {riskLevelLabel(result.riskLevel)}
      </p>

      <div className="mt-6 space-y-4 text-xl leading-relaxed sm:text-2xl">
        <div>
          <h2 className="text-lg font-bold text-slate-700 sm:text-xl">어떤 종류인가요</h2>
          <ul className="mt-2 list-disc space-y-1 pl-6">
            {result.category.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-lg font-bold text-slate-700 sm:text-xl">왜 위험할 수 있나요</h2>
          <ul className="mt-2 list-disc space-y-1 pl-6">
            {result.reason.map((r, i) => (
              <li key={`${i}-${r}`}>{r}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border-2 border-black/10 bg-white/60 p-4">
          <h2 className="text-lg font-bold text-slate-800 sm:text-xl">지금 이렇게 하세요</h2>
          <p className="mt-2 font-semibold text-slate-900">{result.recommendation}</p>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={() => speak(result)}
          className="inline-flex min-h-12 min-w-[10rem] items-center justify-center gap-2 rounded-xl border-2 border-slate-400 bg-white px-5 text-lg font-semibold text-slate-900 hover:bg-slate-50"
        >
          <Volume2 className="size-6" aria-hidden />
          읽어주기
        </button>
        <button
          type="button"
          onClick={stop}
          className="inline-flex min-h-12 min-w-[10rem] items-center justify-center gap-2 rounded-xl border-2 border-slate-400 bg-white px-5 text-lg font-semibold text-slate-900 hover:bg-slate-50"
        >
          <VolumeX className="size-6" aria-hidden />
          멈춤
        </button>
      </div>
    </section>
  )
}
