# Project 제작 가이드

이 포트폴리오는 Markdown 자동 파싱 대신, **각 프로젝트를 독립된 HTML(Astro) + JS 페이지로 직접 구현**하는 구조를 사용한다.

## 1. 새 프로젝트 추가 절차

1. **개별 페이지 생성**: `src/pages/projects/<slug>.astro` 파일을 만들어 해당 프로젝트만의 인터랙티브 HTML, SVG/Canvas 시각화, 클라이언트 `<script>`(JS/TS)를 자유롭게 작성한다.
   - 공통 헤더·태그·데모/리포 링크·목록 복귀 바를 재사용하려면 `src/layouts/ProjectPageLayout.astro`로 감싼다.
   - 프로젝트 전용 풀스크린 경험을 원하면 `BaseLayout.astro` 또는 독립 HTML 구조로 직접 작성할 수 있다.
2. **카탈로그 등록**: `src/data/projects.ts`의 `PROJECTS` 배열에 `ProjectEntry` 메타데이터를 추가한다.
   - 등록 즉시 홈(`/`) 프리뷰와 `/projects` 목록·검색·카테고리 필터에 자동 반영된다.

## 2. `ProjectEntry` 필드

- **필수**: `id`, `href` (예: `"/projects/my-app"`), `type` (`"work" | "toy"`), `title`, `category`, `summary`, `tags`
- **선택**: `period`, `role`, `status` (`"active" | "completed" | "archived"`), `highlights`, `demoUrl`, `repoUrl`, `thumbnail` (`{ url, alt }`)

## 3. 구현 원칙

- 프로젝트 전용 모듈이나 스크립트가 커지면 `src/features/projects/<slug>/` 하위에 분리해 관리한다.
- UI 토큰, 반응형 브레이크포인트, 터치 타겟, 접근성 기준은 `docs/ui-guide.md`를 따른다.
