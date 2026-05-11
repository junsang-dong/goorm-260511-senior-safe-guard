import { Loader2, ShieldAlert } from 'lucide-react'
import { useAnalysisStore } from '../store/analysisStore'
import { analyzeMessage } from '../api/analyzeClient'

export function MessageForm() {
  const { message, loading, error, setMessage, setLoading, setResult, setError } =
    useAnalysisStore()

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const data = await analyzeMessage(message)
      setResult(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : '분석에 실패했습니다.')
    } finally {
      setLoading(false)
    }
  }

  const mock = import.meta.env.VITE_MOCK_AI === '1'

  return (
    <form
      onSubmit={onSubmit}
      className="mx-auto flex w-full max-w-2xl flex-col gap-4 px-4 pb-10 pt-4"
    >
      {mock && (
        <p
          className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-center text-lg text-amber-950"
          role="status"
        >
          데모 모드입니다. 실제 AI 대신 간단한 예시 분석만 합니다.
        </p>
      )}

      <label htmlFor="msg" className="text-left text-xl font-semibold text-slate-900">
        받은 문자나 카톡을 그대로 붙여 넣으세요
      </label>
      <textarea
        id="msg"
        name="message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        rows={8}
        maxLength={4000}
        placeholder="예: [국민지원금] 저금리 대출..."
        className="min-h-[12rem] w-full resize-y rounded-2xl border-2 border-slate-300 bg-white p-4 text-xl leading-relaxed text-slate-900 shadow-inner outline-none ring-teal-500 focus:border-teal-500 focus:ring-2"
        disabled={loading}
        autoComplete="off"
      />
      <div className="flex flex-wrap items-center justify-between gap-3 text-base text-slate-600">
        <span>{message.length} / 4000자</span>
      </div>

      {error && (
        <p
          className="rounded-xl border-2 border-red-400 bg-red-50 px-4 py-3 text-center text-lg text-red-900"
          role="alert"
        >
          {error}
        </p>
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-stretch">
        <button
          type="submit"
          disabled={loading || message.trim().length === 0}
          className="inline-flex min-h-14 min-w-[12rem] flex-1 items-center justify-center gap-2 rounded-2xl bg-teal-600 px-6 text-2xl font-bold text-white shadow-md transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          {loading ? (
            <>
              <Loader2 className="size-8 animate-spin" aria-hidden />
              분석 중...
            </>
          ) : (
            <>
              <ShieldAlert className="size-8" aria-hidden />
              위험도 분석하기
            </>
          )}
        </button>
      </div>
    </form>
  )
}
