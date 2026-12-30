import projectsData from "@/data/projects.json";
import type { PaginatedResult, Project, ProjectFilters } from "./types";

/** Listing page size — the single knob for pagination everywhere. */
export const PAGE_SIZE = 10;

const projects = projectsData as Project[];

/** Case-insensitive match on name and description. */
function matchesQuery(project: Project, query: string): boolean {
  const q = query.toLowerCase();
  return (
    project.name.toLowerCase().includes(q) ||
    project.description.toLowerCase().includes(q)
  );
}

/**
 * Single query function for the listing (DRY): applies search, type, and
 * status filters, then paginates. Order of operations matters — filter first,
 * paginate second, so totals reflect the filtered set.
 *
 * - Empty/omitted filters are no-ops (everything matches).
 * - `page` is clamped into [1, totalPages], so an out-of-range URL param
 *   (e.g. stale after narrowing a filter) still returns a valid page.
 */
export function getProjects(filters: ProjectFilters): PaginatedResult<Project> {
  const { query = "", type, status, page = 1 } = filters;

  const filtered = projects.filter(
    (p) =>
      (!query.trim() || matchesQuery(p, query.trim())) &&
      (!type || p.type === type) &&
      (!status || p.status === status)
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * PAGE_SIZE;

  return {
    items: filtered.slice(start, start + PAGE_SIZE),
    total: filtered.length,
    page: safePage,
    pageSize: PAGE_SIZE,
    totalPages,
  };
}

/** Lookup for the detail page; `undefined` → caller renders 404. */
export function getProjectById(id: string): Project | undefined {
  return projects.find((p) => p.id === id);
}
