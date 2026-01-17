import { useState } from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { ActivityTable } from '@/components/activities/ActivityTable';
import { ActivityFormDialog } from '@/components/activities/ActivityFormDialog';
import { ActivityViewDialog } from '@/components/activities/ActivityViewDialog';
import { useActivities, Activity, ActivityFormData } from '@/hooks/useActivities';
import { Loader2 } from 'lucide-react';

export default function Activities() {
  const { activities, isLoading, createActivity, updateActivity, deleteActivity } = useActivities();
  const [formOpen, setFormOpen] = useState(false);
  const [viewOpen, setViewOpen] = useState(false);
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(null);

  const handleCreate = () => {
    setSelectedActivity(null);
    setFormOpen(true);
  };

  const handleEdit = (activity: Activity) => {
    setSelectedActivity(activity);
    setFormOpen(true);
  };

  const handleView = (activity: Activity) => {
    setSelectedActivity(activity);
    setViewOpen(true);
  };

  const handleDelete = (id: string) => {
    deleteActivity.mutate(id);
  };

  const handleSubmit = async (data: ActivityFormData) => {
    if (selectedActivity) {
      await updateActivity.mutateAsync({ id: selectedActivity.id, ...data });
    } else {
      await createActivity.mutateAsync(data);
    }
    setFormOpen(false);
  };

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="flex flex-col items-center gap-4">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="text-muted-foreground">Memuat activities...</p>
          </div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">Activities</h1>
          <p className="text-muted-foreground mt-1">
            Manage your activities and content
          </p>
        </div>

        {/* Table */}
        <ActivityTable
          activities={activities}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onView={handleView}
          onCreate={handleCreate}
        />

        {/* Form Dialog */}
        <ActivityFormDialog
          open={formOpen}
          onOpenChange={setFormOpen}
          activity={selectedActivity}
          onSubmit={handleSubmit}
          isLoading={createActivity.isPending || updateActivity.isPending}
        />

        {/* View Dialog */}
        <ActivityViewDialog
          open={viewOpen}
          onOpenChange={setViewOpen}
          activity={selectedActivity}
        />
      </div>
    </AdminLayout>
  );
}
