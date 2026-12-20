// 블로그 전체에서 쓰는 기본 설정
export const SITE = {
  name: 'jiyeon bang',
  tagline: 'this place was a shelter ,',
  description: 'JIYEON BANG',
  // 홈 첫 화면의 종이쪽지 소개글 (윗글, 아래 작은 글)
  note: 'a shelter for fragments of the world as i once saw it.',
  noteFoot: ['nikon d5300, mostly 2015–2019.', 'paused for now,'],
  // 한 페이지에 보여줄 글 수
  pageSize: 6,
  // 메뉴 단어 → 태그. tag가 null이면 홈으로 이동
  menu: [
    { word: 'this', tag: 'share' },
    { word: 'place', tag: 'travel' },
    { word: 'was', tag: 'photo' },
    { word: 'a', tag: 'text' },
    { word: 'shelter', tag: 'work' },
    { word: ',', tag: null },
  ] as { word: string; tag: string | null }[],
};

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** 사이트 안쪽 주소 만들기 (GitHub 기본 주소로 배포될 때의 하위 경로까지 처리) */
export function url(path = '/'): string {
  return base + (path.startsWith('/') ? path : '/' + path);
}

/** 태그 → 주소에 쓰는 형태 (소문자, 공백은 -) */
export function tagSlug(tag: string): string {
  return tag.trim().toLowerCase().replace(/\s+/g, '-');
}

/**
 * 글 아래에 보여줄 해시태그.
 * 메뉴와 연결된 분류 태그(share, travel, photo, text, work)는 메뉴에서만 쓰고 화면에는 보이지 않는다.
 */
export function visibleTags(tags: string[]): string[] {
  const hidden = new Set(SITE.menu.filter((m) => m.tag).map((m) => tagSlug(m.tag as string)));
  return tags.filter((tag) => !hidden.has(tagSlug(tag)));
}

/** 날짜 → "november 17, 2019" */
export function formatDate(d: Date): string {
  return d
    .toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
    .toLowerCase();
}
