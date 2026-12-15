import type { CollectionEntry } from "astro:content";
import type { ProjectStatus } from "@/project-status";

type Project = CollectionEntry<"projects">;

// "Equine Browser" -> "equine-browser"
export function projectSlug(name: string) {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function projectHref(project: Project) {
  return `/projects/${projectSlug(project.data.name)}`;
}

// live things first, then paused, then finished, then dead
const rank: Record<ProjectStatus, number> = {
  active: 0,
  ongoing: 0,
  wip: 1,
  hiatus: 2,
  done: 3,
  archived: 4,
  dead: 4,
};

export function sortProjects(projects: Project[]) {
  return [...projects].sort(
    (a, b) =>
      rank[a.data.status] - rank[b.data.status] ||
      a.data.name.localeCompare(b.data.name),
  );
}

// still going, for the home page
export function isLive(project: Project) {
  return rank[project.data.status] <= 2;
}
