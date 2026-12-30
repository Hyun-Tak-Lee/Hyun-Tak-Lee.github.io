export type ProjectType = "work" | "toy";
export type ProjectStatus = "active" | "completed" | "archived";

export interface ProjectEntry {
  /** URL 경로 및 식별자 (예: "realtime-monitor" -> /projects/realtime-monitor) */
  id: string;
  /** 개별 HTML/JS 프로젝트 페이지 경로 */
  href: string;
  /** 프로젝트 구분: 업무 프로젝트("work") 또는 Toy Project("toy") */
  type: ProjectType;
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

export const PROJECT_TYPE_LABEL: Record<ProjectType, string> = {
  work: "업무 프로젝트",
  toy: "Toy Project",
};

export const PROJECT_TYPE_META: Record<
  ProjectType,
  { label: string; eyebrow: string; description: string; emptyMessage: string }
> = {
  work: {
    label: "업무 프로젝트",
    eyebrow: "WORK PROJECTS",
    description: "실무 환경에서 설계·구현·운영에 참여한 프로젝트입니다.",
    emptyMessage: "등록된 업무 프로젝트가 아직 없습니다.",
  },
  toy: {
    label: "Toy Project",
    eyebrow: "TOY PROJECTS",
    description: "학습과 실험, 아이디어 검증을 위해 개인적으로 만든 프로젝트입니다.",
    emptyMessage: "등록된 Toy Project가 아직 없습니다.",
  },
};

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

export function getProjectsByType(
  type: ProjectType,
  items: ProjectEntry[] = PROJECTS,
): ProjectEntry[] {
  return items.filter((item) => item.type === type);
}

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
