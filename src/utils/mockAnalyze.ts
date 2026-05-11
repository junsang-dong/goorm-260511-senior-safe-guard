import type { AnalyzeResponse } from '../types/analysis'

/** 로컬 UI 데모용: 실제 AI 없이 간단 휴리스틱 */
export function mockAnalyze(message: string): AnalyzeResponse {
  const hasUrl = /https?:\/\/|bit\.ly|tinyurl|goo\.gl|me2\.kr|오픈카톡/i.test(
    message,
  )
  const remote =
    /anydesk|teamviewer|quicksupport|원격\s*지원|화면\s*공유|상담\s*앱|원격\s*앱/i.test(
      message,
    )
  const finance =
    /대출|저금리|금감원|국민은행|신한|하나은행|우리은행|지원금|정부지원/i.test(
      message,
    )
  const appInstall = /앱\s*설치|앱을\s*설치|링크\s*설치|apk/i.test(message)

  if (remote && (hasUrl || appInstall || finance)) {
    return {
      riskLevel: 'CRITICAL',
      category: ['원격제어 앱 유도', finance ? '금융사기' : '의심 링크'],
      reason: [
        '원격 지원·화면 공유 관련 표현이 있습니다.',
        hasUrl ? '외부 링크가 포함되어 있습니다.' : '앱 설치를 권하는 내용이 있습니다.',
      ],
      recommendation: '앱 설치·화면 공유·원격 연결은 하지 마시고 가족이나 경찰에 바로 문의하세요.',
    }
  }

  if ((finance && appInstall) || (finance && hasUrl)) {
    return {
      riskLevel: 'HIGH',
      category: ['금융사기', '앱·링크 유도'],
      reason: [
        '금융·지원금·대출 관련 표현과 함께 앱이나 링크를 요구합니다.',
        '공식 기관은 문자로 앱 설치를 요구하지 않는 경우가 많습니다.',
      ],
      recommendation: '링크를 누르거나 앱을 설치하지 말고 은행 공식 전화로 확인하세요.',
    }
  }

  if (/택배|주소\s*오류|재배송|분실/i.test(message) && hasUrl) {
    return {
      riskLevel: 'MEDIUM',
      category: ['스미싱 가능성'],
      reason: ['택배 안내처럼 보이며 링크가 포함되어 있습니다.'],
      recommendation: '택배사 공식 앱이나 고객센터로 직접 확인하세요.',
    }
  }

  if (hasUrl || appInstall) {
    return {
      riskLevel: 'LOW',
      category: ['링크·앱 안내'],
      reason: ['링크나 앱 설치 안내가 있습니다. 발신처를 꼭 확인하세요.'],
      recommendation: '모르는 번호·계정에서 온 링크는 누르지 마세요.',
    }
  }

  return {
    riskLevel: 'SAFE',
    category: ['특이사항 적음'],
    reason: ['흔한 사기 문구가 크게 보이지 않습니다. 그래도 발신처 확인은 필요합니다.'],
    recommendation: '금전·개인정보 요구가 있으면 가족과 상의하세요.',
  }
}
