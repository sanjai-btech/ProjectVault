import { createFileRoute, Link } from "@tanstack/react-router";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { ArrowUpRight, FolderPlus, Image, PlusCircle, Sparkles, UserCheck } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/")({
  component: AdminDashboard,
});

type Project = {
  id: string;
  title: string;
  department: string | null;
  academic_year: string | null;
  domain: string | null;
  guide_name: string | null;
  image_url: string | null;
  created_at: string;
};

function AdminDashboard() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchDashboard = async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from("projects")
      .select("id,title,department,academic_year,domain,guide_name,image_url,created_at")
      .order("created_at", { ascending: false });

    if (error) {
      console.error(error);
      toast.error("Failed to load dashboard data");
      setLoading(false);
      return;
    }

    setProjects(data || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const totalProjects = projects.length;
  const totalDepartments = new Set(projects.map((p) => p.department).filter(Boolean)).size;
  const totalGuides = new Set(projects.map((p) => p.guide_name).filter(Boolean)).size;
  const projectsWithImages = projects.filter((p) => p.image_url).length;

  const projectsPerDept = Object.values(
    projects.reduce((acc: Record<string, { department: string; count: number }>, p) => {
      const dept = p.department || "Unknown";
      acc[dept] = acc[dept] || { department: dept, count: 0 };
      acc[dept].count += 1;
      return acc;
    }, {})
  );

  const recent = projects.slice(0, 6);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge variant="outline" className="rounded-full">Overview</Badge>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight">
            Welcome back, Coordinator
          </h1>
          <p className="text-sm text-muted-foreground">
            Live dashboard from your Supabase project vault.
          </p>
        </div>

        <Link to="/admin/new">
          <Button className="rounded-full bg-gradient-brand text-primary-foreground shadow-elegant">
            <PlusCircle className="mr-1 size-4" /> Add Project
          </Button>
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { k: loading ? "..." : totalProjects.toString(), v: "Total Projects", trend: "live", icon: FolderPlus },
          { k: loading ? "..." : totalDepartments.toString(), v: "Departments", trend: "live", icon: Sparkles },
          { k: loading ? "..." : totalGuides.toString(), v: "Project Guides", trend: "live", icon: UserCheck },
          { k: loading ? "..." : projectsWithImages.toString(), v: "Projects With Images", trend: "live", icon: Image },
        ].map((s) => (
          <Card key={s.v} className="border-border/60">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex size-10 items-center justify-center rounded-xl bg-gradient-brand text-primary-foreground">
                  <s.icon className="size-4" />
                </div>
                <Badge variant="secondary" className="rounded-full text-[10px]">
                  {s.trend}
                </Badge>
              </div>
              <div className="mt-4 font-display text-3xl font-bold">{s.k}</div>
              <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
                {s.v}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="border-border/60 lg:col-span-2">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold">Projects by Department</h2>
              <Link to="/admin/analytics" className="inline-flex items-center text-sm text-primary hover:underline">
                Full analytics <ArrowUpRight className="ml-1 size-3" />
              </Link>
            </div>

            <div className="mt-4">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={projectsPerDept}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                  <XAxis
                    dataKey="department"
                    stroke="currentColor"
                    opacity={0.6}
                    fontSize={11}
                    interval={0}
                    angle={-15}
                    textAnchor="end"
                    height={70}
                  />
                  <YAxis stroke="currentColor" opacity={0.6} fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      borderRadius: 12,
                      border: "1px solid var(--border)",
                      background: "var(--card)",
                    }}
                  />
                  <Bar dataKey="count" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/60">
          <CardContent className="p-6">
            <h2 className="font-display text-lg font-semibold">Top Domains</h2>
            <ul className="mt-4 space-y-3">
              {Object.entries(
                projects.reduce((acc: Record<string, number>, p) => {
                  const domain = p.domain || "Unknown";
                  acc[domain] = (acc[domain] || 0) + 1;
                  return acc;
                }, {})
              )
                .sort((a, b) => b[1] - a[1])
                .slice(0, 5)
                .map(([domain, count]) => (
                  <li key={domain}>
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium">{domain}</span>
                      <span className="text-muted-foreground">{count}</span>
                    </div>
                    <div className="mt-1 h-2 overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-gradient-brand"
                        style={{
                          width: `${Math.max((count / Math.max(totalProjects, 1)) * 100, 8)}%`,
                        }}
                      />
                    </div>
                  </li>
                ))}

              {!loading && projects.length === 0 && (
                <li className="text-sm text-muted-foreground">No domain data yet.</li>
              )}
            </ul>
          </CardContent>
        </Card>
      </div>

      <Card className="border-border/60">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold">Recent Uploads</h2>
            <Link to="/admin/projects" className="text-sm text-primary hover:underline">
              Manage all →
            </Link>
          </div>

          <div className="mt-4 overflow-hidden rounded-xl border border-border/60">
            <table className="w-full text-sm">
              <thead className="bg-muted/60 text-xs uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-4 py-3 text-left">Project</th>
                  <th className="px-4 py-3 text-left">Department</th>
                  <th className="px-4 py-3 text-left">Year</th>
                  <th className="px-4 py-3 text-left">Guide</th>
                  <th className="px-4 py-3 text-right">Image</th>
                </tr>
              </thead>

              <tbody>
                {loading && (
                  <tr>
                    <td colSpan={5} className="px-4 py-10 text-center text-muted-foreground">
                      Loading dashboard...
                    </td>
                  </tr>
                )}

                {!loading &&
                  recent.map((p) => (
                    <tr key={p.id} className="border-t border-border/60 hover:bg-accent/40">
                      <td className="px-4 py-3">
                        <div className="font-medium">{p.title}</div>
                        <div className="text-xs text-muted-foreground">{p.domain || "-"}</div>
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">{p.department || "-"}</td>
                      <td className="px-4 py-3 text-muted-foreground">{p.academic_year || "-"}</td>
                      <td className="px-4 py-3">
                        <Badge className="rounded-full bg-accent-gold/20 text-accent-gold-foreground border-0">
                          {p.guide_name || "Not assigned"}
                        </Badge>
                      </td>
                      <td className="px-4 py-3 text-right">
                        {p.image_url ? (
                          <img
                            src={p.image_url}
                            alt={p.title}
                            className="ml-auto h-10 w-14 rounded-md border object-cover"
                          />
                        ) : (
                          <span className="text-xs text-muted-foreground">No Image</span>
                        )}
                      </td>
                    </tr>
                  ))}

                {!loading && recent.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-4 py-10 text-center text-muted-foreground">
                      No projects added yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}