# 제목 조판

웹에서는 npm i intorest-font 실행 후 앱 진입점에서 아래 CSS를 한 번 불러온다.

```js
import 'intorest-font/fonts/woff2/intorest.css'
```

```css
.headline {
  font-family: "IntoRest", sans-serif;
  font-weight: 600;
  font-style: normal;
  font-synthesis: none;
  line-height: 1.12;
  letter-spacing: 0;
  word-break: keep-all;
}
.subtitle { font-family: "IntoRestUpright", sans-serif; font-weight: 400; }
```

기본체는 이미 12도 기울었다. 오른쪽 끝에 0.2em 정도 여유를 두고 확인한다.
바른체의 설치용 이름은 IntoRest Upright, 웹 CSS 이름은 IntoRestUpright다.

| 굵기 | 첫 시안에서 써 볼 곳 |
|---|---|
| 200 ExtraLight | 넓은 포스터의 큰 숫자 |
| 300 Light | 큰 화면의 부제 |
| 400 Regular | 날짜와 장소 |
| 500 Medium | 로고와 발표 제목 |
| 600 SemiBold | 작은 썸네일에서도 보여야 할 핵심어 |

두 줄 제목은 행간 1.05~1.15에서 시작한다. 긴 설명은 시스템 고딕 등 본문 서체에 맡긴다.
