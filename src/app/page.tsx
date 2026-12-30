export const instant = false;

import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { getProjects } from "@/lib/projects";
import { AppHeader } from "@/components/app-header";
import { ProjectCard } from "@/components/project-card";
import { ProjectFilters } from "@/components/project-filters";
import { ProjectPagination } from "@/components/project-pagination";
import { SearchX } from "lucide-react";
import { Suspense } from "react";

export const metadata = { title: "Projects · Kanopy" };

interface Props {
  searchParams: Promise<{ q?: string; type?: string; status?: string; page?: string }>;
}

export default async function ProjectsPage({ searchParams }: Props) {
  const user = await getSession();
  if (!user) redirect("/login");

  const { q, type, status, page } = await searchParams;
  const result = getProjects({
    query: q,
    type,
    status,
    page: Number(page) || 1,
  });

  return (
    <div className="min-h-screen bg-muted/20">
      <AppHeader user={user} />
      <main className="mx-auto max-w-5xl space-y-5 px-4 py-6">
        <div>
          <h1 className="text-xl font-semibold">Projects</h1>
          <p className="text-sm text-muted-foreground">
            Search and filter government and software projects.
          </p>
        </div>

        <Suspense>
          <ProjectFilters />
        </Suspense>

        {result.items.length === 0 ? (
          <div className="flex flex-col items-center gap-2 rounded-lg border border-dashed py-16 text-center">
            <SearchX className="size-8 text-muted-foreground" />
            <p className="font-medium">No projects found</p>
            <p className="text-sm text-muted-foreground">
              Try adjusting your search or filters.
            </p>
          </div>
        ) : (
          <div className="grid gap-3">
            {result.items.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}

        <Suspense>
          <ProjectPagination
            page={result.page}
            totalPages={result.totalPages}
            total={result.total}
            pageSize={result.pageSize}
          />
        </Suspense>
      </main>
    </div>
  );
}
