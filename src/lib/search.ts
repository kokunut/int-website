/** 제목 검색: 앞뒤 공백을 무시하고 대소문자를 구분하지 않는다("ai" 로 "AI 공모전" 검색). 빈 검색어는 모두 일치 */
export function matchesQuery(text: string, query: string): boolean {
  const q = query.trim().toLocaleLowerCase('ko-KR');
  return q === '' || text.toLocaleLowerCase('ko-KR').includes(q);
}
