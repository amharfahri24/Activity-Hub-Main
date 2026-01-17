import { Activity } from '@/hooks/useActivities';
import { format } from 'date-fns';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { StatusBadge } from '@/components/ui/status-badge';
import { CalendarDays, Clock } from 'lucide-react';

interface ActivityViewDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  activity: Activity | null;
}

export function ActivityViewDialog({
  open,
  onOpenChange,
  activity,
}: ActivityViewDialogProps) {
  if (!activity) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto glass-card border-border">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold flex items-center gap-3">
            {activity.title}
            <StatusBadge status={activity.status} />
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          {/* Image */}
          {activity.image_url && (
            <div className="rounded-lg overflow-hidden border border-border">
              <img
                src={activity.image_url}
                alt={activity.title}
                className="w-full h-64 object-cover"
              />
            </div>
          )}

          {/* Metadata */}
          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <CalendarDays className="w-4 h-4" />
              Created: {format(new Date(activity.created_at), 'MMMM d, yyyy')}
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Updated: {format(new Date(activity.updated_at), 'MMMM d, yyyy')}
            </div>
          </div>

          {/* Description */}
          {activity.description && (
            <div className="prose prose-invert prose-sm max-w-none">
              <div
                dangerouslySetInnerHTML={{ __html: activity.description }}
                className="text-foreground"
              />
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
