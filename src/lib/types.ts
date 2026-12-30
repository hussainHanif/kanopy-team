export type ProjectType = "gov" | "soft";

export type ProjectStatus = "active" | "in-progress" | "completed" | "on-hold";

export interface Project {
  id: string;
  name: string;
  status: ProjectStatus;
  type: ProjectType;
  description: string;
}

export interface WhitelistUser {
  username: string;
  password: string;
  name: string;
}

export interface SessionUser {
  username: string;
  name: string;
}

export interface ProjectFilters {
  query?: string;
  type?: string;
  status?: string;
  page?: number;
}

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export const PROJECT_TYPES: { value: ProjectType; label: string }[] = [
  { value: "gov", label: "Government" },
  { value: "soft", label: "Software" },
];

export const PROJECT_STATUSES: { value: ProjectStatus; label: string }[] = [
  { value: "active", label: "Active" },
  { value: "in-progress", label: "In Progress" },
  { value: "completed", label: "Completed" },
  { value: "on-hold", label: "On Hold" },
];
