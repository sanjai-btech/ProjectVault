import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart, Pie, PieChart,
  ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";
import {
  innovationTrend, projectsPerDept, projectsPerDomain, projectsPerYear, STATS,
} from "@/data/projects";

export const Route = createFileRoute("/analytics")({
  head: () => ({
    meta: [
      { title: "Analytics — ProjectVault" },
      { name: "description", content: "Innovation analytics across departments, domains and academic years." },
    ],
  }),
  component: AnalyticsPage,
});

const COLORS = ["#1e2a78", "#e0a82e", "#3b5bdb", "#f4b942", "#0c1a4a", "#7c5cff", "#22c55e"];

function AnalyticsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <section className="border-b border-border/60 bg-gradient-hero">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <Badge variant="outline" className="rounded-full">Analytics</Badge>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Innovation <span className="text-gradient-brand">at a glance</span>
          </h1>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            Track how projects, domains and award-worthy work evolve across academic years.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-6 px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { k: STATS.totalProjects + "+", v: "Total Projects" },
            { k: STATS.departments + "", v: "Departments" },
            { k: STATS.guides + "", v: "Faculty Guides" },
            { k: STATS.awards + "", v: "Awards & Patents" },
          ].map((s) => (
            <Card key={s.v} className="border-border/60">
              <CardContent className="p-6">
                <div className="font-display text-3xl font-bold text-foreground">{s.k}</div>
                <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{s.v}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <ChartCard title="Projects per Academic Year">
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={projectsPerYear}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                <XAxis dataKey="year" stroke="currentColor" opacity={0.6} fontSize={12} />
                <YAxis stroke="currentColor" opacity={0.6} fontSize={12} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)", background: "var(--card)" }} />
                <Bar dataKey="projects" radius={[8, 8, 0, 0]} fill="url(#brandGrad)" />
                <defs>
                  <linearGradient id="brandGrad" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#e0a82e" />
                    <stop offset="100%" stopColor="#1e2a78" />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="Projects per Domain">
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie data={projectsPerDomain} dataKey="count" nameKey="domain" innerRadius={60} outerRadius={100} paddingAngle={2}>
                  {projectsPerDomain.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)", background: "var(--card)" }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="Department-wise Distribution">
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

          <ChartCard title="Innovation Trend (Filings vs Awards)">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={innovationTrend}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                <XAxis dataKey="month" stroke="currentColor" opacity={0.6} fontSize={12} />
                <YAxis stroke="currentColor" opacity={0.6} fontSize={12} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)", background: "var(--card)" }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Line type="monotone" dataKey="filings" stroke="#1e2a78" strokeWidth={3} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="awards" stroke="#e0a82e" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
      </section>
      <Footer />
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
