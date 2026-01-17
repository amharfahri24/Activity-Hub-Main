import { cn } from '@/lib/utils';

type Status = 'draft' | 'published' | 'archived';

interface StatusBadgeProps {
  status: Status;
  className?: string;
}

const statusConfig: Record<Status, { label: string; className: string }> = {
  draft: {
    label: 'Draft',
    className: 'bg-warning/15 text-warning border-warning/30',
  },
  published: {
    label: 'Published',
    className: 'bg-success/15 text-success border-success/30',
  },
  archived: {
    label: 'Archived',
    className: 'bg-muted text-muted-foreground border-muted',
  },
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border',
        config.className,
        className
      )}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current mr-1.5" />
      {config.label}
    </span>
  );
}
