import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PROJECTS, type Project } from "@/data/projects";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft, Award, BookLock, CalendarDays, CheckCircle2, Code2, Compass,
  Eye, FileLock2, GraduationCap, Lock, Rocket, Tag, Users,
} from "lucide-react";

export const Route = createFileRoute("/projects/$id")({
  loader: ({ params }) => {
    const p = PROJECTS.find((x) => x.id === params.id);
    if (!p) throw notFound();
    return p;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.title ?? "Project"} — ProjectVault` },
      { name: "description", content: loaderData?.abstract.slice(0, 155) ?? "Project details" },
    ],
  }),
  notFoundComponent: () => (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="font-display text-3xl font-bold">Project not found</h1>
        <p className="mt-2 text-muted-foreground">The project you're looking for is not in the repository.</p>
        <Link to="/projects"><Button className="mt-6 rounded-full">Back to projects</Button></Link>
      </div>
      <Footer />
    </div>
  ),
  component: ProjectDetail,
});

function ProjectDetail() {
  const p = Route.useLoaderData() as Project;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Header */}
      <section className="relative overflow-hidden border-b border-border/60 bg-gradient-hero">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <Link to="/projects" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="size-4" /> Back to projects
          </Link>
          <div className="mt-6 flex flex-wrap items-center gap-2 text-xs">
            <Badge className="rounded-full bg-gradient-brand text-primary-foreground border-0">{p.department}</Badge>
            <Badge variant="outline" className="rounded-full">{p.year}</Badge>
            <Badge variant="outline" className="rounded-full"><Tag className="mr-1 size-3" />{p.domain}</Badge>
            <Badge className="rounded-full bg-accent-gold/20 text-accent-gold-foreground border-0">
              <Award className="mr-1 size-3" />{p.status}
            </Badge>
          </div>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            {p.title}
          </h1>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-2"><GraduationCap className="size-4" /> Guide: <strong className="text-foreground">{p.guide}</strong></span>
            <span className="inline-flex items-center gap-2"><Users className="size-4" /> Team size: <strong className="text-foreground">{p.teamSize}</strong></span>
            <span className="inline-flex items-center gap-2"><CalendarDays className="size-4" /> {p.year}</span>
            <span className="inline-flex items-center gap-2"><Eye className="size-4" /> {p.views.toLocaleString()} views</span>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-3 lg:px-8">
        {/* Main */}
        <div className="space-y-8 lg:col-span-2">
          <SectionCard icon={Compass} title="Abstract">
            <p className="leading-relaxed text-foreground/90">{p.abstract}</p>
          </SectionCard>

          <SectionCard icon={CheckCircle2} title="Objectives">
            <ul className="space-y-2">
              {p.objectives.map((o) => (
                <li key={o} className="flex gap-3 text-foreground/90">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent-gold" /> {o}
                </li>
              ))}
            </ul>
          </SectionCard>

          <SectionCard icon={Code2} title="Technologies Used">
            <div className="flex flex-wrap gap-2">
              {p.technologies.map((t) => (
                <Badge key={t} className="rounded-full bg-secondary text-secondary-foreground hover:bg-secondary">
                  {t}
                </Badge>
              ))}
            </div>
          </SectionCard>

          <SectionCard icon={Eye} title="Project Screenshots">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {p.screenshots.map((s, i) => (
                <div key={i} className="aspect-[4/3] overflow-hidden rounded-xl border border-border/60 shadow-elegant">
                  <div
                    className="flex h-full w-full items-end p-3 text-xs font-medium text-white"
                    style={{ background: `linear-gradient(135deg, ${s.color}, oklch(0.25 0.1 265))` }}
                  >
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard icon={Rocket} title="Future Scope">
            <p className="leading-relaxed text-foreground/90">{p.futureScope}</p>
          </SectionCard>
        </div>

        {/* Sidebar */}
        <aside className="space-y-6">
          <Card className="border-border/60">
            <CardContent className="space-y-4 p-6">
              <h3 className="font-display text-lg font-semibold">Project Snapshot</h3>
              <Row label="Department" value={p.department} />
              <Row label="Academic Year" value={p.year} />
              <Row label="Domain" value={p.domain} />
              <Row label="Status" value={p.status} />
              <Row label="Team Size" value={String(p.teamSize)} />
              <Row label="Faculty Guide" value={p.guide} />
            </CardContent>
          </Card>

          <Card className="border-accent-gold/30 bg-accent-gold/5">
            <CardContent className="p-6">
              <div className="flex items-center gap-2 text-accent-gold-foreground">
                <Lock className="size-4" />
                <h3 className="font-display text-base font-semibold">Restricted Materials</h3>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">
                The following project artifacts are accessible only to department staff and authorized
                coordinators.
              </p>
              <ul className="mt-4 space-y-2 text-sm">
                <Restricted icon={Code2} label="Source code" />
                <Restricted icon={FileLock2} label="Full project report" />
                <Restricted icon={BookLock} label="Datasets & confidential docs" />
                <Restricted icon={Lock} label="Download links" />
              </ul>
              <Link to="/login">
                <Button className="mt-5 w-full rounded-full bg-gradient-brand text-primary-foreground">
                  Staff Sign-in
                </Button>
              </Link>
            </CardContent>
          </Card>
        </aside>
      </section>

      <Footer />
    </div>
  );
}

function SectionCard({
  icon: Icon, title, children,
}: { icon: React.ComponentType<{ className?: string }>; title: string; children: React.ReactNode }) {
  return (
    <Card className="border-border/60">
      <CardContent className="p-6 sm:p-8">
        <div className="mb-4 flex items-center gap-3">
          <div className="flex size-9 items-center justify-center rounded-lg bg-gradient-brand text-primary-foreground">
            <Icon className="size-4" />
          </div>
          <h2 className="font-display text-xl font-semibold">{title}</h2>
        </div>
        {children}
      </CardContent>
    </Card>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4 text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className="text-right font-medium text-foreground">{value}</span>
    </div>
  );
}

function Restricted({ icon: Icon, label }: { icon: React.ComponentType<{ className?: string }>; label: string }) {
  return (
    <li className="flex items-center justify-between rounded-lg border border-border/60 bg-background/60 px-3 py-2">
      <span className="inline-flex items-center gap-2"><Icon className="size-4 text-muted-foreground" />{label}</span>
      <Badge variant="outline" className="rounded-full text-[10px]">Staff only</Badge>
    </li>
  );
}
