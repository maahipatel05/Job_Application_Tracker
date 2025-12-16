import { useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Area,
  AreaChart,
} from 'recharts';
import { TrendingUp, TrendingDown, Briefcase, Calendar, CheckCircle2, XCircle, BarChart3 } from 'lucide-react';
import { AppShell } from '@/components/AppShell';
import { useApplicationStore } from '@/store/applicationStore';
import { STATUS_CONFIG, ApplicationStatus } from '@/types';
import { cn } from '@/lib/utils';
import { EmptyState } from '@/components/EmptyState';

const CHART_COLORS = {
  wishlist: '#0ea5e9',
  applied: '#f59e0b',
  interview: '#a855f7',
  offer: '#22c55e',
  rejected: '#ef4444',
};

export default function InsightsPage() {
  const { applications, events } = useApplicationStore();

  const stats = useMemo(() => {
    const total = applications.length;
    const byStatus = (Object.keys(STATUS_CONFIG) as ApplicationStatus[]).reduce((acc, status) => {
      acc[status] = applications.filter(app => app.status === status).length;
      return acc;
    }, {} as Record<ApplicationStatus, number>);

    const thisWeek = applications.filter(app => {
      const created = new Date(app.createdAt);
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      return created >= weekAgo;
    }).length;

    const responseRate = total > 0 
      ? ((byStatus.interview + byStatus.offer) / total * 100).toFixed(1) 
      : '0';

    const conversionRate = byStatus.applied > 0 
      ? (byStatus.interview / byStatus.applied * 100).toFixed(1) 
      : '0';

    return { total, byStatus, thisWeek, responseRate, conversionRate };
  }, [applications]);

  const funnelData = useMemo(() => {
    return [
      { name: 'Wishlist', value: stats.byStatus.wishlist, fill: CHART_COLORS.wishlist },
      { name: 'Applied', value: stats.byStatus.applied, fill: CHART_COLORS.applied },
      { name: 'Interview', value: stats.byStatus.interview, fill: CHART_COLORS.interview },
      { name: 'Offer', value: stats.byStatus.offer, fill: CHART_COLORS.offer },
    ];
  }, [stats]);

  const weeklyData = useMemo(() => {
    const weeks: { week: string; applications: number }[] = [];
    for (let i = 3; i >= 0; i--) {
      const weekStart = new Date();
      weekStart.setDate(weekStart.getDate() - (i * 7));
      const weekEnd = new Date(weekStart);
      weekEnd.setDate(weekEnd.getDate() + 7);

      const count = applications.filter(app => {
        const created = new Date(app.createdAt);
        return created >= weekStart && created < weekEnd;
      }).length;

      weeks.push({
        week: `Week ${4 - i}`,
        applications: count,
      });
    }
    return weeks;
  }, [applications]);

  const statusDistribution = useMemo(() => {
    return Object.entries(stats.byStatus).map(([status, count]) => ({
      name: STATUS_CONFIG[status as ApplicationStatus].title,
      value: count,
      color: CHART_COLORS[status as ApplicationStatus],
    }));
  }, [stats]);

  if (applications.length === 0) {
    return (
      <AppShell>
        <EmptyState
          icon={<BarChart3 className="h-12 w-12" />}
          title="No Data Yet"
          description="Start adding job applications to see your insights and analytics here."
          className="min-h-[60vh]"
        />
      </AppShell>
    );
  }

  return (
    <AppShell>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="space-y-6"
      >
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">Insights</h1>
          <p className="text-muted-foreground">Track your job search progress</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Total Applications"
            value={stats.total}
            icon={<Briefcase className="h-5 w-5" />}
            trend={stats.thisWeek > 0 ? `+${stats.thisWeek} this week` : 'No new applications'}
            trendUp={stats.thisWeek > 0}
          />
          <StatCard
            title="Response Rate"
            value={`${stats.responseRate}%`}
            icon={<TrendingUp className="h-5 w-5" />}
            trend="Interviews + Offers"
            trendUp={Number(stats.responseRate) > 20}
          />
          <StatCard
            title="Conversion Rate"
            value={`${stats.conversionRate}%`}
            icon={<CheckCircle2 className="h-5 w-5" />}
            trend="Applied to Interview"
            trendUp={Number(stats.conversionRate) > 15}
          />
          <StatCard
            title="Pending Events"
            value={events.filter(e => new Date(e.dateTime) >= new Date()).length}
            icon={<Calendar className="h-5 w-5" />}
            trend="Upcoming interviews"
            trendUp={true}
          />
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Conversion Funnel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass rounded-2xl p-6"
          >
            <h3 className="text-lg font-semibold mb-4">Conversion Funnel</h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={funnelData} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--popover))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                    labelStyle={{ color: 'hsl(var(--foreground))' }}
                  />
                  <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                    {funnelData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Status Distribution */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass rounded-2xl p-6"
          >
            <h3 className="text-lg font-semibold mb-4">Status Distribution</h3>
            <div className="h-[300px] flex items-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {statusDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--popover))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                    labelStyle={{ color: 'hsl(var(--foreground))' }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-2">
                {statusDistribution.map((item) => (
                  <div key={item.name} className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-sm text-muted-foreground">{item.name}</span>
                    <span className="text-sm font-medium">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Weekly Trend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass rounded-2xl p-6"
        >
          <h3 className="text-lg font-semibold mb-4">Weekly Application Trend</h3>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weeklyData}>
                <defs>
                  <linearGradient id="colorApplications" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="week" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--popover))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                  }}
                  labelStyle={{ color: 'hsl(var(--foreground))' }}
                />
                <Area
                  type="monotone"
                  dataKey="applications"
                  stroke="#0ea5e9"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorApplications)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </motion.div>
    </AppShell>
  );
}

function StatCard({
  title,
  value,
  icon,
  trend,
  trendUp,
}: {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend: string;
  trendUp: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass rounded-xl p-5"
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm text-muted-foreground">{title}</span>
        <div className="p-2 rounded-lg bg-primary/10 text-primary">{icon}</div>
      </div>
      <p className="text-3xl font-bold text-foreground">{value}</p>
      <div className="flex items-center gap-1 mt-2">
        {trendUp ? (
          <TrendingUp className="h-4 w-4 text-status-offer" />
        ) : (
          <TrendingDown className="h-4 w-4 text-status-rejected" />
        )}
        <span className={cn('text-xs', trendUp ? 'text-status-offer' : 'text-muted-foreground')}>
          {trend}
        </span>
      </div>
    </motion.div>
  );
}
