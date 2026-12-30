import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge, TypeBadge } from "@/components/project-badges";
import type { Project } from "@/lib/types";
import { ChevronRight } from "lucide-react";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/projects/${project.id}`} className="group block">
      <Card className="transition-all hover:border-primary/40 hover:shadow-md">
        <CardHeader className="pb-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <CardTitle className="text-base group-hover:text-primary">
              {project.name}
            </CardTitle>
            <div className="flex items-center gap-2">
              <TypeBadge type={project.type} />
              <StatusBadge status={project.status} />
              <ChevronRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <p className="line-clamp-2 text-sm text-muted-foreground">
            {project.description}
          </p>
        </CardContent>
      </Card>
    </Link>
  );
}
