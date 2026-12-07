# Sodam-tokens
피그마의 variables를 토큰으로 저장 및 관리

## 설치

```bash
npm install sodam-tokens
```

## 사용

### Tailwind CSS v4

```css
@import "tailwindcss";
@import "sodam-tokens/tailwind";
```

```html
<div class="bg-olive-50 text-grey-10 rounded-8 text-14 leading-24 font-700 font-1">...</div>
```

### CSS 변수 / SCSS

```css
@import "sodam-tokens/css";

.box { border-radius: var(--radius-8); color: var(--color-grey-10); }
```

```scss
@use "sodam-tokens/scss" as *;

.box { border-radius: $radius-8; }
```

## 토큰 이름 규칙

| Figma 그룹 | 변수 | Tailwind 클래스 |
| --- | --- | --- |
| color | `--color-olive-50` | `bg-olive-50`, `text-olive-50` |
| corner radius | `--radius-8` | `rounded-8` |
| font family | `--font-1` (Noto Sans KR), `--font-2` (Inter) | `font-1` |
| font size | `--text-14` | `text-14` |
| font weight | `--font-weight-700` | `font-700` |
| line height | `--leading-24` | `leading-24` |
| letter spacing | `--tracking--0_4` | `tracking--0_4` |
| stroke weight | `--stroke-1_5` | `border-(length:--stroke-1_5)` |
| width / height | `--width-260`, `--height-48` | `w-(--width-260)`, `h-(--height-48)` |
| opacity | `--opacity-100` | `opacity-(--opacity-100)` |

- 소수점은 `_`로 표기합니다: `2.5` → `2_5`
- 투명도가 있는 색은 `%` 없이 붙습니다: `white 97%` → `white-97`, `chartreuse-green 14 45%` → `chartreuse-green-14-45`
- 숫자 값은 `px`(opacity는 `%`, font weight는 단위 없음)로 출력됩니다.

## 빌드

```bash
npm run build
```

`tokens/sodam.json`(Figma variables 내보내기)을 읽어 `dist/`에 CSS·SCSS·Tailwind 파일을 생성합니다.
새 Figma 그룹이 추가되면 `build-tokens.mjs`의 `GROUPS`에 네임스페이스와 단위를 등록해야 빌드됩니다.
