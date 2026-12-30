export const instant = false;

import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { getProjectById } from "@/lib/projects";
import { AppHeader } from "@/components/app-header";
import { StatusBadge, TypeBadge } from "@/components/project-badges";
import { statusLabel, typeLabel } from "@/lib/labels";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function ProjectDetailPage({ params }: Props) {
  const user = await getSession();
  if (!user) redirect("/login");

  const { id } = await params;
  const project = getProjectById(id);
  if (!project) notFound();

  return (
    <div className="min-h-screen bg-muted/20">
      <AppHeader user={user} />
      <main className="mx-auto max-w-3xl space-y-4 px-4 py-6">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/">
            <ArrowLeft className="size-4" />
            Back to projects
          </Link>
        </Button>

        <Card>
          <CardHeader>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1">
                <CardTitle className="text-2xl">{project.name}</CardTitle>
                <p className="text-sm text-muted-foreground">ID: {project.id}</p>
              </div>
              <div className="flex gap-2">
                <TypeBadge type={project.type} />
                <StatusBadge status={project.status} />
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <section>
              <h2 className="mb-1 text-sm font-medium text-muted-foreground">
                Description
              </h2>
              <p className="leading-relaxed">{project.description}</p>
            </section>

            <dl className="grid grid-cols-1 gap-4 rounded-lg border bg-muted/30 p-4 text-sm sm:grid-cols-3">
              <div>
                <dt className="text-muted-foreground">Project ID</dt>
                <dd className="font-medium">{project.id}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Type</dt>
                <dd className="font-medium">{typeLabel(project.type)}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Status</dt>
                <dd className="font-medium">{statusLabel(project.status)}</dd>
              </div>
            </dl>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
