import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Legend, Pie, PieChart,
  ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";
import { innovationTrend, projectsPerDept, projectsPerDomain, projectsPerYear } from "@/data/projects";

export const Route = createFileRoute("/admin/analytics")({
  component: AdminAnalytics,
});

const COLORS = ["#1e2a78", "#e0a82e", "#3b5bdb", "#f4b942", "#0c1a4a", "#7c5cff", "#22c55e"];

function AdminAnalytics() {
  return (
    <div className="space-y-6">
      <div>
        <Badge variant="outline" className="rounded-full">Analytics</Badge>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight">Department Insights</h1>
        <p className="text-sm text-muted-foreground">Track innovation, awards and domain spread across academic years.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <ChartCard title="Projects per Year">
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={projectsPerYear}>
              <defs>
                <linearGradient id="gold" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#e0a82e" stopOpacity={0.7} />
                  <stop offset="100%" stopColor="#e0a82e" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
              <XAxis dataKey="year" stroke="currentColor" opacity={0.6} fontSize={12} />
              <YAxis stroke="currentColor" opacity={0.6} fontSize={12} />
              <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)", background: "var(--card)" }} />
              <Area type="monotone" dataKey="projects" stroke="#1e2a78" strokeWidth={3} fill="url(#gold)" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Domain Distribution">
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={projectsPerDomain} dataKey="count" nameKey="domain" innerRadius={55} outerRadius={100} paddingAngle={2}>
                {projectsPerDomain.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)", background: "var(--card)" }} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Department-wise Output">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={projectsPerDept} layout="vertical" margin={{ left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
              <XAxis type="number" stroke="currentColor" opacity={0.6} fontSize={12} />
              <YAxis type="category" dataKey="department" stroke="currentColor" opacity={0.7} fontSize={11} width={120} />
              <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)", background: "var(--card)" }} />
              <Bar dataKey="count" radius={[0, 8, 8, 0]} fill="#1e2a78" />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Filings vs Awards (last 9 months)">
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={innovationTrend}>
              <defs>
                <linearGradient id="navy" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#1e2a78" stopOpacity={0.6} />
                  <stop offset="100%" stopColor="#1e2a78" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="goldL" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#e0a82e" stopOpacity={0.6} />
                  <stop offset="100%" stopColor="#e0a82e" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
              <XAxis dataKey="month" stroke="currentColor" opacity={0.6} fontSize={12} />
              <YAxis stroke="currentColor" opacity={0.6} fontSize={12} />
              <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)", background: "var(--card)" }} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Area type="monotone" dataKey="filings" stroke="#1e2a78" fill="url(#navy)" strokeWidth={2.5} />
              <Area type="monotone" dataKey="awards" stroke="#e0a82e" fill="url(#goldL)" strokeWidth={2.5} />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  );
}

function ChartCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Card className="border-border/60">
      <CardContent className="p-6">
        <h3 className="font-display text-lg font-semibold">{title}</h3>
        <div className="mt-4">{children}</div>
      </CardContent>
    </Card>
  );
}
