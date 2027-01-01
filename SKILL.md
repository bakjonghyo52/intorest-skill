---
name: intorest-design
description: 인토레스트(IntoRest) 한글 제목과 별 효과를 쓰거나, 포스터·썸네일·카드뉴스의 배치와 SVG 여백을 검사할 때 사용한다. 발표 표지, 웹폰트, 키네틱 타이포그래피와 영상 프롬프트도 지원한다. Korean display typography, carousel layout checks, posters, motion briefs and YouTube thumbnails.
---

# 인토레스트로 디자인하기

## 내용부터 결정한다

- 요청에서 매체, 읽는 사람, 먼저 읽혀야 할 한 문장, 꼭 유지할 표현, 납품 형식을 추출한다. 원문과 제안 문구를 구분한다. 확정된 고유명사, 수치, 단위, 조사, 날짜는 보존한다. 미정 정보는 빈칸으로 두고 전달 시 표시한다.
- 제목을 줄여도 되는 경우에만 짧은 문구를 제안한다. 바꾸지 말라는 원문이 길면 줄바꿈과 공간 배분을 먼저 바꾼다. 임의로 잘라내거나 과장하지 않는다.
- 아래 표에서 매체에 맞는 가이드 하나와 [레이아웃 규칙](references/layout-rules.md)을 읽는다. 관련 없는 가이드는 열지 않는다.
- 같은 원문으로 두 가지 배치를 비교하고 목적에 맞는 안을 골라 제작한다. 사용자가 한 안만 원하면 선택한 결과만 제공한다.

| 요청 | 읽을 가이드 |
|---|---|
| 유튜브 썸네일 | [youtube-thumbnail](references/youtube-thumbnail.md) |
| 정보·브랜드 모션 | [motion-graphics](references/motion-graphics.md) |
| 글자가 주인공인 모션 | [kinetic-typography](references/kinetic-typography.md) |
| 행사 포스터 | [event-poster](references/event-poster.md) |
| 카드뉴스 | [card-news](references/card-news.md) |
| 홈페이지, 웹폰트 | [homepage](references/homepage.md) |
| 본문 서체 고르기 | [body-fonts](references/body-fonts.md) |
| AI 영상 모델용 프롬프트 | [ai-video-prompt](references/ai-video-prompt.md) |
| 3D 포스터, 썸네일, 카드뉴스 표지 | [form-graphics](references/form-graphics.md) |
| 굵기에 맞는 오브젝트와 색 | [moods](references/moods.md) |

AI 영상 프롬프트를 요청받으면 ai-video-prompt의 출력 규칙이 우선한다. 완성된 프롬프트 하나만 출력하고, 아래의 제작과 전달 절차는 적용하지 않는다.

## 제작한다

1. [레이아웃](references/layout-examples.md)에서 규격과 예제를 고른다. 사용자 지정 크기가 우선이다. 설치된 패키지나 키트의 examples와 fonts/woff2를 먼저 찾는다. 없다면 https://github.com/bakjonghyo52/intorest-font 에서 필요한 예제와 폰트를 받는다. 외부 접근이 제한되면 사용 가능한 로컬 파일을 확인한다.
2. [서체와 굵기](references/typography.md)에 따라 제목, 보조 정보, 장식을 분리한다. 사진이 있으면 피사체 얼굴과 제품 로고를 피해 배치한다. 생성 이미지에는 바탕과 피사체만 만들고 제목은 HTML이나 SVG text로 직접 조판한다. 수정 가능한 원본을 유지한다.
3. [특수 효과](references/special-effects.md)는 강조할 이유가 있을 때만 사용한다. 표지에 힘이 필요하면 [입체 그래픽](references/form-graphics.md)을 먼저 검토한다. 글자와 장식이 경쟁하면 장식부터 줄인다. 여러 장은 같은 색, 정렬선, 번호 위치를 유지한다.

## 확인하고 전달한다

[출력 점검표](references/preflight.md)를 따른다. HTML/SVG 예제는 브라우저에서 [글자 경계 검사](scripts/check-layout.js)를 실행할 수 있다. 카드뉴스는 [카드뉴스 검사](scripts/check-cards.js)도 실행한다. 잘림이 있으면 줄을 다시 나누고 재검사한다. 검사 도구의 통과만으로 가독성이나 사실 여부를 판단하지 않는다.

요청 크기의 결과물, 편집 가능한 원본, 실제 확인한 항목과 미확인 항목을 전달한다. 폰트를 배포할 때 LICENSE를 포함한다. 원본을 확인하지 못했다면 렌더링이나 인쇄 검증을 완료했다고 쓰지 않는다.
