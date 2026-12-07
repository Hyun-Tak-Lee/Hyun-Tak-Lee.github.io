# Project 도메인 가이드

`src/content/projects/` 및 `src/features/projects/` 관련 콘텐츠와 코드를 작성·수정할 때 참조한다. 공통 문체와 서술 원칙은 `docs/post-guide.md`를 따른다.

> 현재 세부 작성 규칙은 추후 보완 예정이며, 스키마 기반 필수 구조만 명시한다.

## 1. 콘텐츠 위치 및 Frontmatter 스키마

- **위치**: `src/content/projects/**/*.{md,mdx}` (`src/content.config.ts`의 `projectSchema` 적용)
- **필수 필드**: `title`, `pubDate`, `category`
- **선택 필드**: `kind`, `sub_category`, `description`, `tags`, `image`, `architecture`

## 2. 파일 및 게시글 네이밍

공통 규칙은 `docs/post-guide.md`를 따르며, `projects` 도메인에서는 아래 기준을 적용한다.

- **경로 구조**: 프로젝트 단위로 폴더를 구성하고 `src/content/projects/<project-slug>/index.md`를 기본으로 한다. (`index.md`는 `/projects/<project-slug>` URL로 매핑되며, 동일 폴더에 아키텍처 데이터를 함께 배치하기 적합하다.)
- **하위 문서**: 프로젝트 내 세부 주제를 분리할 경우 `src/content/projects/<project-slug>/<subtopic>.md`로 추가한다. (`/projects/<project-slug>/<subtopic>`로 매핑)
- **폴더·파일명 패턴**: 프로젝트 고유 식별자 중심의 `kebab-case`
- **제목 패턴**: `<프로젝트명>` 또는 `<프로젝트명>: <핵심 역할/주제>` 형태의 명사구

## 3. 아키텍처 데이터

프로젝트 아키텍처 다이어그램 데이터는 다음 두 방식 중 하나로 정의할 수 있다.

- 포스트 frontmatter의 `architecture` 필드
- 동일 경로의 `architecture.{yaml,yml,json}` 또는 `architecture/*.{yaml,yml,json}` 파일 (`groups`, `nodes`, `edges`, `order` 필드 지원)
