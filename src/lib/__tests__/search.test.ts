import { describe, expect, it } from 'vitest';
import { matchesQuery } from '../search';

describe('matchesQuery', () => {
  it('빈 검색어·공백만 있으면 모두 일치', () => {
    expect(matchesQuery('AI 공모전', '')).toBe(true);
    expect(matchesQuery('AI 공모전', '   ')).toBe(true);
  });

  it('영문 대소문자를 구분하지 않는다', () => {
    expect(matchesQuery('AI 공모전 안내', 'ai')).toBe(true);
    expect(matchesQuery('ai 해커톤', 'AI')).toBe(true);
    expect(matchesQuery('SW 특강', 'Sw 특')).toBe(true);
  });

  it('앞뒤 공백은 무시하고 없는 단어는 불일치', () => {
    expect(matchesQuery('채용 공고', ' 채용 ')).toBe(true);
    expect(matchesQuery('채용 공고', '후기')).toBe(false);
  });
});
