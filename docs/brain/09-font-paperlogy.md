# 09. Paperlogy 폰트 정리

인트 학생회가 선본 이후 새로 쓰는 폰트입니다. 2026-12-28에 받은 `Paperlogy-1.000.zip` 기준으로 정리했습니다.

## 기본 정보

| 항목 | 내용 |
| --- | --- |
| 이름 | Paperlogy (버전 1.000) |
| 저작권 | © 2024 PT& (www.designptn.com) |
| 디자인 | 이주임(Lee Juim) 리디자인. 한글은 Gmarket Sans, 영문은 Montserrat 계열 |
| 라이선스 | SIL Open Font License 1.1 (폰트 파일 안에 적힌 내용 기준) |
| 굵기 | 9종. 기울임체는 없음 |
| 글자 수 | 11,723자. 현대 한글 11,172자 전부 포함, 한자는 없음 |

선본 때 쓰던 Gmarket Sans를 바탕으로 만든 폰트라 굵은 제목은 서로 비슷해 보입니다. 가장 큰 차이는 굵기 종류입니다(웹사이트에 쓰던 Gmarket Sans 2종 → Paperlogy 9종).

## 받은 파일

| 파일 | 굵기 | 숫자 값 | 웹사이트 사용 |
| --- | --- | --- | --- |
| `Paperlogy-1Thin.ttf` | Thin | 100 | - |
| `Paperlogy-2ExtraLight.ttf` | ExtraLight | 200 | - |
| `Paperlogy-3Light.ttf` | Light | 300 | - |
| `Paperlogy-4Regular.ttf` | Regular | 400 | O |
| `Paperlogy-5Medium.ttf` | Medium | 500 | O |
| `Paperlogy-6SemiBold.ttf` | SemiBold | 600 | O |
| `Paperlogy-7Bold.ttf` | Bold | 700 | O |
| `Paperlogy-8ExtraBold.ttf` | ExtraBold | 800 | O |
| `Paperlogy-9Black.ttf` | Black | 900 | O |

파일 하나가 약 660KB입니다. 웹사이트에는 용량을 줄인 woff2(약 160KB)로 바꿔 넣었습니다.

## 웹사이트에서 쓰는 굵기

| 쓰는 곳 | 굵기 |
| --- | --- |
| 배너의 큰 글자(INT.) | Black 900 |
| 페이지 제목, 섹션 제목, 큰 숫자 | ExtraBold 800 |
| 작은 제목, 버튼, 강조 | Bold 700 |
| 메뉴, 표 머리글 | SemiBold 600 |
| 본문 | Medium 500 |
| 보조 설명 일부 | Regular 400 |

## 주의할 점

- **없는 기호:** ✓ ⚠ ★ ♥ ＋(전각)는 폰트에 없어서 기기 기본 글꼴로 나옵니다. 아이콘은 이미지로 넣는 것이 안전합니다.
- **한자:** 폰트에 없어서 다른 글꼴로 나옵니다.
- **숫자:** 폭이 모두 같아 날짜나 금액을 세로로 맞추기 좋습니다.
- **자간:** 제목은 -0.01em 정도가 적당합니다. 더 좁히면 글자가 붙어 보입니다.
- **라이선스:** 상업적 이용과 웹 사용, 수정이 가능합니다. 폰트 파일만 따로 파는 것은 안 되고, 파일을 재배포할 때는 저작권과 라이선스 문구를 함께 넣어야 합니다.

## 웹사이트 코드 위치

| 항목 | 위치 |
| --- | --- |
| 폰트 파일 | `src/app/fonts/Paperlogy-*.woff2` |
| 폰트 등록 | `src/app/layout.tsx` (`--font-paperlogy`) |
| 적용 | `src/app/globals.css`의 `body` |
| 링크 공유 이미지 | `src/app/fonts/Paperlogy-Bold.ttf`, `src/app/opengraph-image.tsx` |
| 라이선스 | `src/app/fonts/Paperlogy-OFL.txt` |
| 브랜드 문서 | `docs/brain/08-brand.md` |
