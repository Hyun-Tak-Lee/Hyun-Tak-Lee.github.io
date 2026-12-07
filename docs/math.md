# Math 도메인 가이드

`src/content/math/` 및 `src/features/math/` 관련 콘텐츠와 코드를 작성·수정할 때 참조한다. 공통 네이밍과 문체 원칙은 `docs/post-guide.md`를 따른다.

> 현재 세부 작성 규칙은 추후 보완 예정이며, 스키마·네이밍 및 수식 표기 기본 사항만 명시한다.

## 1. 콘텐츠 위치 및 Frontmatter 스키마

- **위치**: `src/content/math/**/*.{md,mdx}` (`src/content.config.ts`의 `mathSchema` 적용, 하위 폴더를 나누어도 URL은 `/math/<파일명>`으로 유지)
- **필수 필드**: `title`, `pubDate`, `category`
- **선택 필드**: `kind`, `sub_category`, `description`, `tags`, `tested` (`true`: 테스트 완료, `false`: 테스트 미완료), `image`

## 2. 파일 및 게시글 네이밍

공통 규칙은 `docs/post-guide.md`를 따르며, `math` 도메인에서는 아래 기준을 적용한다.

- **경로 구조**: `src/content/math/<category-kebab>/<slug>.md` (`category`를 소문자 `kebab-case` 폴더명으로 대응)
- **파일명 중복 금지**: URL이 `/math/<slug>`로 평탄화되므로 서로 다른 카테고리 폴더 간에도 파일명이 중복되지 않도록 한다.
- **파일명 패턴**: `<정리/개념명>.md`
- **제목 패턴**: 정리·개념명 중심의 명사구

## 3. 수식 표기

- `remark-math`와 `rehype-katex` 기반의 KaTeX 문법을 사용한다.
- 인라인 수식은 `$...$`, 블록 수식은 `$$...$$`로 작성한다.
