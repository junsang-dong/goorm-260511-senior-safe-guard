# Senior SafeGuard (NextAI)

고령층을 위한 **금융사기·스미싱·원격제어 앱 유도** 등 의심 문자·카카오톡 내용을 붙여넣으면, GPT 기반으로 **위험도**와 **쉬운 말 행동 안내**를 보여 주는 웹 앱 MVP입니다.

## 목표

- 문자·카톡·URL·앱 설치 유도 문구를 **한 번에 입력**하고 AI가 위험도를 판단합니다.
- **큰 글씨·단순 화면·빨강/초록 계열 색 대비**로 초고령층도 쓰기 쉬운 UX를 지향합니다.

## 주요 기능

| 기능 | 설명 |
|------|------|
| 메시지 위험 분석 | 입력 텍스트를 OpenAI API로 분석해 `SAFE` ~ `CRITICAL` 위험도와 이유·권고를 JSON으로 수신합니다. |
| 원격·금융·링크 맥락 | 시스템 프롬프트에서 AnyDesk/TeamViewer 등 원격 도구, 금융·택배 사칭, 단축 URL·HTTP 등을 함께 고려합니다. |
| 음성 읽기 | 브라우저 **Web Speech API**로 결과를 한국어로 읽어 줍니다. |
| PWA | `vite-plugin-pwa`로 설치형 웹 앱에 가깝게 동작합니다. |
| 로컬 데모 모드 | API 없이 UI·간단 휴리스틱만 쓰려면 `VITE_MOCK_AI=1` 또는 `npm run dev:mock`을 사용합니다. |

## 기술 스택

- **프론트:** React 19, Vite 8, TypeScript, Tailwind CSS v4, Zustand, Lucide React  
- **검증:** Zod  
- **백엔드(배포 시):** Vercel Serverless `POST /api/analyze`, OpenAI Chat Completions(JSON 모드)  
- **AI 모델(기본):** `gpt-4.1-mini` — 환경 변수 `OPENAI_MODEL`으로 변경 가능  

## 시스템 구성

```text
브라우저 (React/Vite)
    POST /api/analyze  →  Vercel Serverless (api/analyze.ts)
                              →  OpenAI API
```

로컬에서 `vite`만 실행하면 `/api` 라우트가 없으므로, **실제 GPT 분석**은 Vercel에 배포하거나 `vercel dev`로 API를 함께 띄워야 합니다.

## 시작하기

### 설치

```bash
npm install
```

### 개발 서버

```bash
npm run dev
```

기본 포트는 Vite 설정에 따릅니다. 특정 포트 예:

```bash
npx vite --port 5161
```

### 모의 분석(오프라인·API 없음)

```bash
npm run dev:mock
```

또는 프로젝트 루트에 `.env.local`을 만들고 다음 한 줄을 넣습니다.

```env
VITE_MOCK_AI=1
```

### 빌드

```bash
npm run build
npm run preview
```

## 환경 변수

| 변수 | 위치 | 설명 |
|------|------|------|
| `OPENAI_API_KEY` | **Vercel(서버)** | 분석 API 전용. 클라이언트에 넣지 마세요. |
| `OPENAI_MODEL` | Vercel(선택) | 기본값 `gpt-4.1-mini` |
| `VITE_MOCK_AI` | 로컬 `.env.local` | `1`이면 클라이언트가 휴리스틱 모의 응답만 사용합니다. |

예시는 [.env.example](.env.example)을 참고하세요.

## API

**`POST /api/analyze`**

- **요청:** `{ "message": "..." }` — 최대 4000자  
- **응답:**  

```json
{
  "riskLevel": "HIGH",
  "category": ["금융사기", "원격제어 앱 유도"],
  "reason": ["앱 설치 유도 포함", "의심 링크 포함"],
  "recommendation": "절대 앱 설치 금지. 가족에게 문의하세요."
}
```

`riskLevel`은 `SAFE` | `LOW` | `MEDIUM` | `HIGH` | `CRITICAL` 중 하나입니다.

## 디렉터리 구조 (요약)

```text
src/
  components/     # 입력 폼, 결과 카드
  pages/          # 홈 화면
  hooks/          # 음성 읽기 등
  store/          # Zustand
  api/            # 클라이언트 fetch
  types/, utils/
api/
  analyze.ts      # Vercel 서버리스 핸들러
lib/
  analysisPrompt.ts   # 시스템·JSON 출력 지침 (서버와 공유)
```

## 보안·운영 참고

- 사용자 메시지에 개인정보가 들어갈 수 있으므로, **불필요한 서버 로그 저장을 피하세요.**  
- 입력 길이는 API에서 제한합니다(prompt injection·비용 완화).  
- 프로덕션에서는 Rate limit·모니터링 등을 단계적으로 붙이는 것을 권장합니다.

## 라이선스

이 저장소는 교육·MVP 용도로 제공됩니다. 사용 조건은 필요 시 별도로 명시하세요.

## 원격 저장소

- GitHub: [junsang-dong/goorm-260511-senior-safe-guard](https://github.com/junsang-dong/goorm-260511-senior-safe-guard)
