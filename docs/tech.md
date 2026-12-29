# Tech 도메인 가이드

`src/content/tech/` 및 `src/features/tech/` 관련 콘텐츠와 코드를 작성·수정할 때 참조한다. 공통 문체와 서술 원칙은 `docs/post-guide.md`를 따른다.

## 1. 콘텐츠 위치 및 Frontmatter 스키마

- **위치**: `src/content/tech/**/*.{md,mdx}` (`src/content.config.ts`의 `techSchema` 적용, 하위 폴더를 나누어도 URL은 `/tech/<파일명>`으로 유지)
- **필수 필드**: `title`, `pubDate`, `category`
- **선택 필드**: `kind`, `sub_category`, `description`, `tags`, `tested` (`true`: 테스트 완료, `false`: 테스트 미완료), `image`

## 2. 파일 및 게시글 네이밍

공통 규칙은 `docs/post-guide.md`를 따르며, `tech` 도메인에서는 아래 기준을 적용한다.

- **경로 구조**: `src/content/tech/<category-kebab>/<slug>.md` (`category`를 소문자 `kebab-case` 폴더명으로 대응)
- **파일명 중복 금지**: URL이 `/tech/<slug>`로 평탄화되므로 서로 다른 카테고리 폴더 간에도 파일명이 중복되지 않도록 한다.
- **파일명 패턴**: `<기술/도메인>-<핵심주제/현상>.md`
- **제목 패턴**: 핵심 대상과 메커니즘·문제를 드러내는 명사구

## 3. `category` 지정 방식

`category`는 `TechFileTree.astro`의 최상위 폴더 역할을 하며, **사용 기술의 영역(도메인)** 기준으로 분류한다.

- `Frontend`: 프론트엔드 프레임워크·UI 기술
- `Backend`: 서버 애플리케이션·런타임·동시성 기술
- `Database`: 데이터 저장소·인메모리 DB·트랜잭션 기술
- `Data Engineering`: 데이터 파이프라인·스트리밍 기술
- `Software Design`: 소프트웨어 설계 원칙·패턴·계약·아키텍처
- `Machine Learning`: 머신러닝·과학적 머신러닝·수치 최적화 기술

## 4. `sub_category` 지정 방식

`sub_category`에는 구체적인 기술명이나 핵심 개념을 문자열 배열(`string[]`)로 지정한다.

## 5. `kind` 및 서술 원칙

- **`kind`**: 글의 성격에 따라 `Tech`, `Problem` 등을 사용한다.
- **서술 방향**: 특정 API 경로나 저수준 코드 세부를 나열하기보다 핵심 개념, 발생 원인, 설계·적용 시 고려사항 중심으로 간결하게 서술한다.
