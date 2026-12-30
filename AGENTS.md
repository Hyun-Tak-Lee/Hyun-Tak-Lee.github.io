# AGENTS.md

## Core Architecture

- **Static First**: 정적 UI는 Astro 컴포넌트로 작성하고 Props 인터페이스를 명시한다. 인터랙션은 브라우저 표준 스크립트를 우선하며, 리액트 컴포넌트는 필요한 경우에만 최소한의 클라이언트 지시자로 제한한다.
- **Individual HTML + JS Projects**: Markdown 컬렉션 자동 파싱을 사용하지 않고, 각 프로젝트는 `src/pages/projects/<slug>.astro`에 독립된 HTML + JS로 직접 구현하며 메타데이터는 `src/data/projects.ts`에 등록한다.
- **CSS-First Theme & A11y**: Tailwind CSS v4 `@theme` 기반 시맨틱 토큰, `light-dark()` 다크 모드, Material Design 3 기준 반응형 레이아웃, 시맨틱 마크업·접근성을 준수한다.

## Reference Docs

작업 성격에 따라 아래 문서를 함께 참조한다.

- **UI·레이아웃·반응형·접근성**: `docs/ui-guide.md`
- **프로젝트 제작 가이드**: `docs/project.md`
