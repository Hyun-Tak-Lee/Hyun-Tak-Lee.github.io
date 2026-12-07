# Tools 도메인 가이드

`src/content/tools/` 및 `src/features/tools/` 관련 콘텐츠와 코드를 작성·수정할 때 참조한다. 공통 파일 네이밍과 기본 문체는 `docs/post-guide.md`를 따른다.

## 1. 콘텐츠 위치 및 Frontmatter 스키마

- **위치**: `src/content/tools/**/*.{md,mdx}` (`src/content.config.ts`의 `toolsSchema` 적용, 하위 폴더를 나누어도 URL은 `/tools/<파일명>`으로 유지)
- **필수 필드**: `title`, `pubDate`, `category`
- **선택 필드**: `kind`, `sub_category`, `description`, `tags`, `tested` (`true`: 테스트 완료, `false`: 테스트 미완료), `image`

## 2. 파일 및 게시글 네이밍

공통 규칙은 `docs/post-guide.md`를 따르며, `tools` 도메인에서는 아래 기준을 적용한다.

- **경로 구조**: `src/content/tools/<category-kebab>/<slug>.md` (`category`를 소문자 `kebab-case` 폴더명으로 대응)
- **파일명 중복 금지**: URL이 `/tools/<slug>`로 평탄화되므로 서로 다른 카테고리 폴더 간에도 파일명이 중복되지 않도록 한다.
- **파일명 패턴**: `<도구명>-<주제>.md` (예: `docker-compose-setup.md`, `git-worktree-usage.md`)
- **제목 패턴**: 대상 도구와 목적이 드러나는 명사구 (예: `Docker 설치 및 기본 사용법`)

## 3. `category` 지정 방식

`category`는 디렉터리 목록의 최상위 분류 역할을 하며, **도구의 용도·영역** 기준으로 분류한다.

- `Environment`: OS 초기 세팅, 셸·터미널·개발 환경 구축
- `Container`: Docker, Kubernetes 등 컨테이너·오케스트레이션 도구
- `CLI`: Git, tmux, jq 등 커맨드라인 유틸리티
- `Database`: PostgreSQL, Redis 등 로컬 설치·접속·관리 도구
- `Editor`: Neovim, VS Code 등 편집기·IDE 설정

## 4. `sub_category` 지정 방식

`sub_category`에는 구체적인 도구명이나 실행 환경(예: `["Docker"]`, `["Ubuntu", "Zsh"]`)을 문자열 배열(`string[]`)로 지정한다.

## 5. `kind` 및 서술 원칙

- **`kind`**: 문서 성격에 따라 `Install`, `Usage`, `Cheatsheet`, `Troubleshooting` 등을 사용한다.
- **서술 방향**: `Tech`(원리·메커니즘 중심)와 달리, 실제 설치·설정·사용에 바로 복사해 활용할 수 있도록 **기준 환경(OS·버전), 실행 명령어, 최소 설정 예제, 동작 확인 방법**을 구체적으로 명시한다.
- **권장 섹션 구성**:
  1. 환경 및 전제 조건 (OS, 도구 버전)
  2. 설치 (Installation)
  3. 기본 설정 및 실행 (Quick Start)
  4. 자주 쓰는 사용법 (Usage / Cheatsheet)
  5. 트러블슈팅 및 주의사항
