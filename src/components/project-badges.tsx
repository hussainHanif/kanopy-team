import { Badge } from "@/components/ui/badge";
import { statusLabel, typeLabel, STATUS_BADGE_CLASSES, TYPE_BADGE_CLASSES } from "@/lib/labels";
import { cn } from "@/lib/utils";

export function TypeBadge({ type, className }: { type: string; className?: string }) {
  return (
    <Badge variant="outline" className={cn(TYPE_BADGE_CLASSES[type], className)}>
      {typeLabel(type)}
    </Badge>
  );
}

export function StatusBadge({ status, className }: { status: string; className?: string }) {
  return (
    <Badge variant="outline" className={cn(STATUS_BADGE_CLASSES[status], className)}>
      {statusLabel(status)}
    </Badge>
  );
}
