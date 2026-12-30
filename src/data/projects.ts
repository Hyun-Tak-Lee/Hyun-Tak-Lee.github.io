export type ProjectStatus = "active" | "completed" | "archived";

export interface ProjectEntry {
  /** URL 경로 및 식별자 (예: "realtime-monitor" -> /projects/realtime-monitor) */
  id: string;
  /** 개별 HTML/JS 프로젝트 페이지 경로 */
  href: string;
  title: string;
  category: string;
  period?: string;
  role?: string;
  status?: ProjectStatus;
  summary: string;
  tags: string[];
  highlights?: string[];
  demoUrl?: string;
  repoUrl?: string;
  thumbnail?: {
    url: string;
    alt: string;
  };
}

export const PROJECT_STATUS_LABEL: Record<ProjectStatus, string> = {
  active: "진행 중",
  completed: "완료",
  archived: "아카이브",
};

/**
 * 개별 HTML/JS 프로젝트 페이지(src/pages/projects/<id>.astro)를 구현한 뒤
 * 아래 배열에 메타데이터를 등록하면 홈과 /projects 목록에 자동으로 노출됩니다.
 */
export const PROJECTS: ProjectEntry[] = [];

export function getProjectCategories(items: ProjectEntry[] = PROJECTS): {
  name: string;
  count: number;
}[] {
  const counts = new Map<string, number>();
  for (const item of items) {
    counts.set(item.category, (counts.get(item.category) ?? 0) + 1);
  }
  return Array.from(counts.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => a.name.localeCompare(b.name, "ko"));
}
