# 홈페이지 사용 가이드

인토레스트는 제목용 서체다. 첫인상과 구획 제목에 쓰고 메뉴, 버튼, 본문, 입력란은 [본문 서체](body-fonts.md)에 맡긴다.

## 1. 역할을 나눈다

| 위치 | 서체 | 이유 |
|---|---|---|
| 첫 화면 제목 | 인토레스트 500, 600 | 브랜드의 인상을 만든다 |
| 구획 제목 | 인토레스트 400, 500 | 훑어볼 때 이정표가 된다 |
| 큰 숫자 | 바른체 200, 300 | 넓은 화면에서 형태가 보인다 |
| 메뉴, 버튼, 표 | 본문 서체 600 | 작은 크기에서 빠르게 읽는다 |
| 본문, 입력란 | 본문 서체 400, 500 | 오래 읽고 정확히 입력한다 |

한 화면에 인토레스트는 두 굵기까지만 쓴다. 기본체와 바른체를 섞을 때는 제목과 숫자처럼 역할을 나눈다.

## 2. 설치

```js
import 'intorest-font/fonts/woff2/intorest.css'
```

```css
:root {
  --font-display: "IntoRest", "Pretendard", sans-serif;
  --font-body: "Pretendard", "Apple SD Gothic Neo", "Noto Sans KR", sans-serif;
}
body { font: 400 1.0625rem/1.65 var(--font-body); word-break: keep-all; overflow-wrap: anywhere; }
h1, h2 { font-family: var(--font-display); font-weight: 500; font-style: normal; font-synthesis: none; letter-spacing: 0; text-wrap: balance; }
h1 { font-size: clamp(2.5rem, 7vw, 7rem); line-height: 1.08; }
h2 { font-size: clamp(1.75rem, 4vw, 3.75rem); line-height: 1.15; }
```

`font-synthesis: none`은 브라우저가 이미 기운 글자를 한 번 더 기울이거나 두껍게 만드는 일을 막는다.

## 3. 굵기별 최소 크기

획이 화면에서 2px 이상 유지되는 크기다.

| 굵기 | 획 두께 (1000 기준) | 최소 글자 크기 |
|---|---|---|
| 200 | 36 | 56px |
| 300 | 68 | 30px |
| 400 | 100 | 20px |
| 500 | 110 | 19px |
| 600 | 120 | 17px |

최소 크기는 획이 남는 한계다. 문장으로 읽힐 제목은 28px 이상에서 시작한다.

## 4. 불러오는 순서

- 첫 화면에 보이는 굵기 하나만 미리 불러온다. 나머지는 필요할 때 불러온다.

```html
<link rel="preload" href="/fonts/IntoRest-Medium.woff2" as="font" type="font/woff2" crossorigin>
```

- 글꼴 파일은 굵기당 약 135~155KB다. 쓰지 않는 굵기의 `@font-face`는 등록해도 내려받지 않지만, 한 번이라도 쓰면 파일 전체를 받는다.
- `font-display: swap`에서는 대체 글꼴과 폭이 달라 줄바꿈이 바뀔 수 있다. 제목 영역의 최소 높이를 정해 아래 내용이 밀리지 않게 한다.
- 캐시를 오래 유지하려면 파일 이름이나 주소에 버전을 붙인다.

## 5. 첫 화면 구성

- 제목은 두 줄 이내로 쓰고, 기본체는 오른쪽에 0.2em의 여유를 둔다.
- 설명은 한 문장, 주요 버튼은 하나로 시작한다.
- 오브젝트는 하나를 크게 쓰거나 셋 이내로 묶는다. 제목보다 먼저 움직이지 않게 한다.
- 320px, 768px, 1440px에서 줄바꿈을 확인한다. 휴대전화에서 원하는 곳에 줄을 바꾸려면 화면 너비별로 `<br>`을 숨기거나 보여 준다.

## 6. 접근성

- 본문 대비는 4.5:1, 큰 글자(24px 이상 또는 굵은 19px 이상)는 3:1 이상으로 맞춘다.
- 제목은 실제 `h1`~`h3` 요소로 쓴다. 이미지로 바꾸면 검색과 화면 낭독기에서 사라진다.
- 장식용 별과 SVG에는 `aria-hidden="true"`를 붙인다.
- `prefers-reduced-motion`에서 등장 효과를 끄고 최종 상태를 보여 준다.

## 7. 검수

1. 글꼴을 차단한 상태에서도 메뉴와 버튼을 쓸 수 있는지 본다.
2. 글자 크기를 200%로 키워 겹침과 가로 스크롤을 찾는다.
3. 긴 상품명과 영문 제목을 넣어 본다.
4. 개발자 도구에서 실제로 적용된 글꼴과 굵기를 확인한다.

## 8. 요청 예시

> $intorest-design 를 우리 홈페이지 제목에 적용해 줘. 본문은 Pretendard를 유지하고 첫 화면에 쓰는 굵기만 미리 불러와 줘. 320px과 1440px에서 줄바꿈을 확인하고 바꾼 파일을 알려 줘.
