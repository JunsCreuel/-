// 자이점 하위 페이지 주소. 메인은 짧게 두고, 자세한 내용은 위쪽 메뉴의 페이지로 나눠 싣는다.
export const PAGES = {
  home: '/',
  brand: '/brand',
  program: '/program',
  equipment: '/equipment',
  review: '/review',
  location: '/location',
  startup: '/startup',
  privacy: '/privacy',
}

// 섹션 id가 실려 있는 페이지. 지금 페이지에 그 섹션이 없으면 scrollToId가 이 페이지로 옮겨 간 뒤 내려간다.
export const SECTION_PAGE = {
  about: PAGES.brand,
  concern: PAGES.program,
  programs: PAGES.program,
  offer: PAGES.program,
  equipment: PAGES.equipment,
  'warm-dome': PAGES.equipment,
  reviews: PAGES.review,
  branches: PAGES.location,
  'branch-zai': PAGES.location,
  'branch-marine': PAGES.location,
  booking: PAGES.location,
  'booking-form': PAGES.location,
  visit: PAGES.location,
  faq: PAGES.location,
  startup: PAGES.startup,
  'startup-form-title': PAGES.startup,
}

// 검색 결과와 공유 미리보기에 실리는 페이지별 제목·설명.
// 빌드 때 scripts/pages.mjs가 이 값으로 페이지마다 HTML을 만들고(주소로 바로 들어와도 열리도록),
// 화면에서 페이지를 옮길 때는 WellnessLayout이 같은 값으로 제목을 바꾼다.
export const SITE_ORIGIN = 'https://wellnessstudio.space'
const SITE = '예뻐졌다 WELLNESS STUDIO'
const ZAI = `${SITE} 용호 자이점`
export const PAGE_META = {
  [PAGES.home]: {
    title: `${ZAI} | 온열돔·두피·바디 관리`,
    description: `부산 남구 용호동 ${ZAI}. 온열돔 전신 웜업부터 두피·얼굴·바디 관리까지 100% 예약제 1:1로 진행합니다.`,
  },
  [PAGES.brand]: {
    title: `브랜드 소개 | ${ZAI}`,
    description: `${SITE}는 예뻐졌다가 쉼을 더해 만든 자매 브랜드입니다. 온열돔으로 몸을 따뜻하게 데운 뒤 두피·얼굴·바디를 1:1로 관리합니다.`,
  },
  [PAGES.program]: {
    title: `관리 프로그램·가격 | ${ZAI}`,
    description: '두피·얼굴·바디·온열 웜업 관리 메뉴와 시간, 가격, 첫 방문 혜택을 안내합니다. 부산 남구 용호동, 100% 예약제.',
  },
  [PAGES.equipment]: {
    title: `장비 소개 | ${ZAI}`,
    description: '전신 온열돔, 페이스·바디 갈바닉, 웰스파 등 관리에 사용하는 장비와 전용 젤을 소개합니다.',
  },
  [PAGES.review]: {
    title: `방문 후기 | ${ZAI}`,
    description: `${ZAI}을 다녀가신 분들의 네이버 방문자 리뷰를 모았습니다.`,
  },
  [PAGES.location]: {
    title: `지점 안내·예약 | ${ZAI}`,
    description: '부산 남구 신선로 566 GS하이츠자이 401동 141-2호. 영업시간과 전화·네이버 예약, 오시는 길, 자주 묻는 질문을 안내합니다.',
  },
  [PAGES.startup]: {
    title: `창업 문의 | ${SITE}`,
    description: `${SITE} 창업·운영 상담 안내. 상담 후 진행 순서를 확인하고 문의를 남겨 주세요.`,
  },
  [PAGES.privacy]: {
    title: `개인정보처리방침 | ${SITE}`,
    description: `${SITE} 개인정보처리방침입니다.`,
  },
}

// 검색에 올릴 페이지(사이트맵). 개인정보처리방침은 싣지 않는다.
export const SITEMAP_PAGES = [PAGES.home, PAGES.brand, PAGES.program, PAGES.equipment, PAGES.review, PAGES.location, PAGES.startup]

// 주소 끝의 '/'를 떼어 PAGES의 값과 견줄 수 있게 한다('/brand/' → '/brand').
export const cleanPath = (pathname) => (pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname) || '/'

// 예전 주소(#/wellness/brand, /wellness/brand)를 지금 주소(/brand)로 바꾼다.
export const fromLegacyPath = (path) => cleanPath(path.replace(/^\/wellness(?=\/|$)/, '') || '/')
