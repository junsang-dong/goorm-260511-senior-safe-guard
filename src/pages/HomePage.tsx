import { MessageForm } from '../components/MessageForm'
import { RiskReport } from '../components/RiskReport'

export function HomePage() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-3xl flex-col pb-16">
      <header className="bg-teal-800 px-4 py-8 text-center text-white shadow-md">
        <p className="text-lg text-teal-100">NextAI Senior SafeGuard</p>
        <h1 className="mt-2 text-3xl font-black leading-tight sm:text-4xl">
          문자·카톡,
          <br />
          위험한지 확인하기
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-teal-100 sm:text-xl">
          복사한 내용만 붙여 넣으면 됩니다. 큰 글씨로 알려 드립니다.
        </p>
      </header>
      <MessageForm />
      <RiskReport />
    </main>
  )
}
