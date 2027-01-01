# 인토레스트 (IntoRest) AI 디자인 스킬 · 카드뉴스·썸네일·포스터 조판과 SVG 검수

Korean typography and layout checks for carousels, YouTube thumbnails, posters and motion briefs. Codex · Claude Code · [MIT](LICENSE)

여러 장에 걸쳐 제목 시작점과 페이지 번호를 맞춰야 할 때 사용하세요. 원고를 먼저 나누고 매체별 조판 기준을 적용합니다. 한글 제목은 HTML이나 SVG의 편집 가능한 글자로 남길 수 있습니다.

> $intorest-design 이 원고를 1080×1350 카드뉴스 5장으로 만들어 줘. 각 장에 근거 하나씩 배치하고 원문의 날짜와 수치는 유지해 줘. HTML 원본과 잘림·여백 검사 결과를 함께 줘.

**어디까지 검사하나요?** [예제](examples/card-news.html)를 브라우저에 열고 폰트가 로드된 뒤 [카드 검사](scripts/check-cards.js)를 실행합니다. 1080×1350 SVG의 글자 크기, 여백, 대비와 쪽 번호 위치를 검사합니다. 다른 크기의 카드나 완성 PNG는 이 검사의 대상이 아닙니다. 결과의 `cards`가 예상 장수인지도 확인하세요. 문장의 사실 여부는 원문과 직접 대조합니다.

**필요한 환경** — 지침은 Markdown으로 읽을 수 있습니다. 예제의 웹폰트는 CDN에서 불러옵니다. 오프라인 작업은 폰트를 따로 준비하세요. 입체 그래픽만 WebGL2가 필요합니다.

[웹폰트 · npm](https://www.npmjs.com/package/intorest-font) · [설치용 서체](https://github.com/bakjonghyo52/intorest-font/releases/latest) · [디자인 키트](https://github.com/bakjonghyo52/intorest-design-kit) · [AI 스킬](https://github.com/bakjonghyo52/intorest-skill)

## 설치 전 확인

스킬 이름은 `intorest-design`입니다. [SKILL.md](SKILL.md)와 참조 파일을 함께 설치하세요. Claude Code는 `/intorest-design`, Codex는 `$intorest-design`으로 호출합니다. 같은 이름의 폴더가 있으면 먼저 내용을 비교하세요.

![규칙대로 만든 다섯 장짜리 카드뉴스](assets/card-news.png)

## 한 번에 설치하기

**가장 쉬운 방법.** 쓰고 있는 AI 에이전트에 아래 문장을 그대로 붙여 넣으세요.

```text
https://github.com/bakjonghyo52/intorest-skill 저장소를 이 프로젝트의 스킬로 설치해 줘. Codex면 .agents/skills/intorest-design, Claude Code면 .claude/skills/intorest-design에 저장소 전체를 복사하고 SKILL.md가 있는지 확인해 줘.
```

**터미널에서 설치.** 프로젝트 폴더에서 사용하는 도구의 한 줄을 실행하세요.

```sh
# Claude Code
git clone --depth 1 https://github.com/bakjonghyo52/intorest-skill.git .claude/skills/intorest-design

# Codex
git clone --depth 1 https://github.com/bakjonghyo52/intorest-skill.git .agents/skills/intorest-design
```

팀에서 특정 버전을 공유하려면 [v1.2.0 ZIP](https://github.com/bakjonghyo52/intorest-skill/releases/download/v1.2.0/IntoRest-Design-Skill.zip)을 풀어 `intorest-design` 폴더 전체를 위 경로에 배치하세요.

## 설치하면 카드뉴스를 이렇게 만듭니다

| 규칙 | 기준 |
|---|---|
| 원고부터 나눈다 | 한 장에 근거 하나, 장별 원고를 먼저 정리 |
| 표지는 짧게 | 제목 12자 이내 |
| 규격을 지킨다 | 1080×1350, 사방 여백 80px |
| 읽히는 크기 | 본문 38~44px, 가장 작은 글자 26px |
| 줄을 끊는다 | 본문 한 줄 18~24자, 조사만 남기지 않기 |
| 자리를 고정한다 | 쪽 번호와 여백은 모든 장에서 같은 위치 |
| 색을 아낀다 | 배경 두 가지, 강조는 장마다 한 곳 |
| 사실을 지킨다 | 날짜와 수치는 원문 그대로, 출처 없는 수치는 쓰지 않기 |

브라우저를 쓸 수 있는 에이전트는 `scripts/check-cards.js`로 여백, 글자 크기, 줄 길이, 명도 대비, 쪽 번호 위치를 직접 잽니다. 전체 규칙은 [카드뉴스 가이드](references/card-news.md)에 있습니다.

## 들어 있는 것

| 가이드 | 다루는 내용 |
|---|---|
| [유튜브 썸네일](references/youtube-thumbnail.md) | 160×90에서 읽히는 크기와 구도 |
| [카드뉴스](references/card-news.md) | 원고 나누기, 장별 역할, 이어지는 배치 |
| [행사 포스터](references/event-poster.md) | 보는 거리로 정하는 글자 크기, 인쇄 |
| [홈페이지](references/homepage.md) | 웹폰트 설치, 굵기별 최소 크기, 접근성 |
| [모션그래픽](references/motion-graphics.md) | 시간, 가속, 반복 영상 |
| [입체 그래픽](references/form-graphics.md) | 3D 포스터, 썸네일, 카드뉴스 표지를 만드는 엔진과 배치 30개 |
| [키네틱 모션그래픽](references/kinetic-typography.md) | 음절 단위 움직임, 박자 맞추기 |
| [AI 영상 프롬프트](references/ai-video-prompt.md) | 상업 모션그래픽 프롬프트 마스터 가이드 29항목 |
| [레이아웃 규칙](references/layout-rules.md) | 순서, 여백, 정렬선, 색의 비율 |
| [본문 추천 글씨체](references/body-fonts.md) | 제목과 맞는 본문 서체 다섯 가지 |

이 밖에 굵기별 무드, 제목 조판, 별표 효과, 출력 점검표와 [카드뉴스 원본 예제](examples/card-news.html), 검사 스크립트 2개가 들어 있습니다. 에이전트는 [SKILL.md](SKILL.md)를 먼저 읽고 요청에 필요한 가이드만 엽니다.

## 알아 두세요

- 스킬은 작업 규칙입니다. 이미지나 영상을 생성하는 서비스는 들어 있지 않습니다.
- 에이전트가 규칙을 놓칠 수 있습니다. 날짜, 이름, 수치는 게시 전에 직접 확인하세요.
- 폰트는 [인토레스트 폰트](https://github.com/bakjonghyo52/intorest-font)에서 받습니다. 예제는 웹폰트를 자동으로 불러옵니다.

[MIT License](LICENSE) · [인토레스트](https://intorest.tech/font.html)
