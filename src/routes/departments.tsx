import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { DEPARTMENTS, PROJECTS } from "@/data/projects";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Atom, Binary, Cpu, Factory, HardHat, Radio, Zap } from "lucide-react";

export const Route = createFileRoute("/departments")({
  head: () => ({
    meta: [
      { title: "Departments — ProjectVault" },
      {
        name: "description",
        content:
          "Engineering departments contributing to ProjectVault innovation archive.",
      },
    ],
  }),
  component: DepartmentsPage,
});

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  "Information Technology": Binary,
  "Computer Science": Cpu,
  "AI & Data Science": Atom,
  "Electronics & Communication": Radio,
  "Electrical & Electronics": Zap,
  "Mechanical Engineering": Factory,
  "Civil Engineering": HardHat,
};

function DepartmentsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="border-b border-border/60 bg-gradient-hero">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <Badge variant="outline" className="rounded-full">
            Departments
          </Badge>

          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Innovation across{" "}
            <span className="text-gradient-brand">
              every discipline
            </span>
          </h1>

          <p className="mt-2 max-w-2xl text-muted-foreground">
            Seven engineering departments contributing curated final-year
            project archives.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {DEPARTMENTS.map((d) => {
            const projects = PROJECTS.filter(
              (p) => p.department === d
            );

            const Icon = ICONS[d] ?? Cpu;

            return (
              <Card
                key={d}
                className="group overflow-hidden border-border/60 transition-all hover:-translate-y-1 hover:shadow-elegant"
              >
                <div className="h-2 bg-gradient-brand" />

                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex size-12 items-center justify-center rounded-xl bg-accent text-accent-foreground transition-colors group-hover:bg-gradient-brand group-hover:text-primary-foreground">
                      <Icon className="size-5" />
                    </div>

                    <div>
                      <h3 className="font-display text-lg font-semibold leading-tight">
                        {d}
                      </h3>

                      <p className="text-xs text-muted-foreground">
                        {projects.length || "—"} sample projects in vault
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm text-muted-foreground">
                    Projects span{" "}
                    {Array.from(
                      new Set(projects.map((p) => p.domain))
                    )
                      .slice(0, 3)
                      .join(", ") || "multiple domains"}
                    .
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1">
                    {Array.from(
                      new Set(
                        projects.flatMap((p) => p.technologies)
                      )
                    )
                      .slice(0, 5)
                      .map((t) => (
                        <Badge
                          key={t}
                          variant="secondary"
                          className="rounded-full text-[10px]"
                        >
                          {t}
                        </Badge>
                      ))}
                  </div>

                  <a
                    href={`/projects?department=${encodeURIComponent(d)}`}
                    className="mt-5 inline-block text-sm font-medium text-primary hover:underline"
                  >
                    View projects →
                  </a>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      <Footer />
    </div>
  );
}