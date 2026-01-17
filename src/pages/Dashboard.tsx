import { AdminLayout } from '@/components/layout/AdminLayout';
import { useActivities } from '@/hooks/useActivities';
import {
  CalendarDays,
  Users,
  Eye,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  Loader2,
} from 'lucide-react';
import { StatusBadge } from '@/components/ui/status-badge';
import { format } from 'date-fns';

export default function Dashboard() {
  const { activities, isLoading } = useActivities();
  const recentActivities = activities.slice(0, 5);

  const stats = [
    {
      label: 'Total Activities',
      value: activities.length.toString(),
      change: '+12%',
      trend: 'up',
      icon: CalendarDays,
    },
    {
      label: 'Published',
      value: activities.filter(a => a.status === 'published').length.toString(),
      change: '+8%',
      trend: 'up',
      icon: Eye,
    },
    {
      label: 'Draft',
      value: activities.filter(a => a.status === 'draft').length.toString(),
      change: '+23%',
      trend: 'up',
      icon: TrendingUp,
    },
    {
      label: 'Archived',
      value: activities.filter(a => a.status === 'archived').length.toString(),
      change: '-2%',
      trend: 'down',
      icon: Users,
    },
  ];

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Welcome back! Here's what's happening with your activities.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="glass-card rounded-xl p-6 glow-border animate-slide-up"
            >
              <div className="flex items-start justify-between">
                <div className="w-10 h-10 rounded-lg bg-primary/15 flex items-center justify-center">
                  <stat.icon className="w-5 h-5 text-primary" />
                </div>
                <span
                  className={`flex items-center text-sm font-medium ${
                    stat.trend === 'up' ? 'text-success' : 'text-destructive'
                  }`}
                >
                  {stat.trend === 'up' ? (
                    <ArrowUpRight className="w-4 h-4" />
                  ) : (
                    <ArrowDownRight className="w-4 h-4" />
                  )}
                  {stat.change}
                </span>
              </div>
              <div className="mt-4">
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Recent Activities */}
        <div className="glass-card rounded-xl overflow-hidden">
          <div className="p-6 border-b border-border">
            <h2 className="text-lg font-semibold text-foreground">
              Recent Activities
            </h2>
          </div>
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-6 w-6 animate-spin text-primary" />
            </div>
          ) : recentActivities.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-muted-foreground">No activities yet</p>
            </div>
          ) : (
            <div className="divide-y divide-border/50">
              {recentActivities.map((activity, index) => (
                <div
                  key={activity.id}
                  className="p-4 hover:bg-muted/20 transition-colors animate-slide-up"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="flex items-center gap-4">
                    {activity.image_url ? (
                      <img
                        src={activity.image_url}
                        alt={activity.title}
                        className="w-12 h-12 rounded-lg object-cover flex-shrink-0"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                        <CalendarDays className="w-5 h-5 text-muted-foreground" />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-foreground truncate">
                        {activity.title}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {format(new Date(activity.created_at), 'MMM d, yyyy')}
                      </p>
                    </div>
                    <StatusBadge status={activity.status} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
