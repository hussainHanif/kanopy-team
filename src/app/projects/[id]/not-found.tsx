import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function ProjectNotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 p-4 text-center">
      <h1 className="text-2xl font-semibold">Project not found</h1>
      <p className="text-muted-foreground">
        The project you are looking for does not exist.
      </p>
      <Button asChild>
        <Link href="/">
          <ArrowLeft className="size-4" />
          Back to projects
        </Link>
      </Button>
    </main>
  );
}
