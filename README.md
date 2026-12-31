# 인토레스트 디자인 스킬

AI에게 디자인을 맡길 때마다 “글자는 크게, 여백은 맞추고, 날짜는 바꾸지 말고”를 다시 설명하지 않아도 됩니다. 한 번 설치하면 Codex와 Claude Code가 매체에 맞는 가이드를 읽고, 정해진 규칙에 따라 만들고 점검합니다.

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

모든 프로젝트에서 쓰려면 경로 앞에 `~/`를 붙이세요. 새 버전은 설치한 폴더에서 `git pull`로 받습니다. 팀 저장소에 함께 커밋하려면 설치한 폴더 안의 `.git` 폴더를 지우세요.

설치한 뒤 새 대화를 열고 요청하세요. 이름을 직접 부르려면 Claude Code에서는 `/intorest-design`, Codex에서는 `$intorest-design`을 씁니다.

> $intorest-design 로 아래 원고를 카드뉴스로 만들어 줘.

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
| [입체 인쇄 모션](references/print-motion.md) | 한글을 입체로 세워 인쇄 기법 10종으로 찍는 엔진과 표지 예제 |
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
