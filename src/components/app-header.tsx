import { logoutAction } from "@/app/actions";
import { Button } from "@/components/ui/button";
import type { SessionUser } from "@/lib/types";
import { FolderSearch, LogOut } from "lucide-react";
import Link from "next/link";

export function AppHeader({ user }: { user: SessionUser }) {
  return (
    <header className="border-b bg-background/80 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <FolderSearch className="size-5 text-primary" />
          <span>Kanopy Projects</span>
        </Link>
        <div className="flex items-center gap-3">
          <span className="hidden text-sm text-muted-foreground sm:inline">
            Signed in as <span className="font-medium text-foreground">{user.name}</span>
          </span>
          <form action={logoutAction}>
            <Button variant="outline" size="sm" type="submit">
              <LogOut className="size-4" />
              <span className="hidden sm:inline">Logout</span>
            </Button>
          </form>
        </div>
      </div>
    </header>
  );
}
