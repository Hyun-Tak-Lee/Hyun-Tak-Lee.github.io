# Math 도메인 가이드

`src/content/math/` 및 `src/features/math/` 관련 콘텐츠와 코드를 작성·수정할 때 참조한다.

> 현재 세부 작성 규칙은 추후 보완 예정이며, 스키마 및 수식 표기 기본 사항만 명시한다.

## 1. 콘텐츠 위치 및 Frontmatter 스키마

- **위치**: `src/content/math/**/*.{md,mdx}` (`src/content.config.ts`의 `mathSchema` 적용)
- **필수 필드**: `title`, `pubDate`, `category`
- **선택 필드**: `kind`, `sub_category`, `description`, `tags`, `image`

## 2. 수식 표기

- `remark-math`와 `rehype-katex` 기반의 KaTeX 문법을 사용한다.
- 인라인 수식은 `$...$`, 블록 수식은 `$$...$$`로 작성한다.
