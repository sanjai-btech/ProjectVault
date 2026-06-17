import { createFileRoute, Link } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PROJECTS, STATS, DEPARTMENTS } from "@/data/projects";
import {
  ArrowRight, Award, BookOpen, Cpu, FlaskConical, GraduationCap,
  Layers, ShieldCheck, Sparkles, TrendingUp, Users,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ProjectVault — Department Project Repository" },
      { name: "description", content: "Discover, explore and celebrate final-year engineering innovation curated by every department." },
      { property: "og:title", content: "ProjectVault — Department Project Repository" },
      { property: "og:description", content: "Discover, explore and celebrate final-year engineering innovation across all departments." },
    ],
  }),
  component: Landing,
});

const featureItems = [
  { icon: BookOpen, title: "Curated Abstracts", desc: "Read clear, structured project abstracts written and verified by faculty guides." },
  { icon: ShieldCheck, title: "Protected Records", desc: "Source code, reports and datasets stay safely with the department — never exposed publicly." },
  { icon: TrendingUp, title: "Innovation Analytics", desc: "Track how research and innovation evolves across years, domains and departments." },
  { icon: Layers, title: "Smart Filters", desc: "Search by department, academic year, domain or technology in a single keystroke." },
  { icon: Sparkles, title: "Featured Innovations", desc: "Highlighted award-winning and patent-filed projects from every academic year." },
  { icon: GraduationCap, title: "Faculty-managed", desc: "Department coordinators add, edit and archive projects through a secure staff portal." },
];

function Landing() {
  const featured = PROJECTS.filter((p) => p.featured).slice(0, 3);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-hero">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_-20%,oklch(0.78_0.15_78/0.15),transparent_60%)]" />
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-28">
          <div className="animate-fade-up">
            <Badge className="rounded-full bg-accent-gold/15 text-accent-gold-foreground border-accent-gold/30 hover:bg-accent-gold/20">
              <Sparkles className="mr-1 size-3" /> Department Innovation Archive
            </Badge>
            <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
              Where every <span className="text-gradient-brand">final-year idea</span> finds its home.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              ProjectVault is the centralized repository for engineering department projects — explore
              abstracts, technologies and future scope of student-led innovation, curated by faculty.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/projects">
                <Button size="lg" className="rounded-full bg-gradient-brand text-primary-foreground shadow-elegant hover:opacity-95">
                  Explore Projects <ArrowRight className="ml-1 size-4" />
                </Button>
              </Link>
              <Link to="/departments">
                <Button size="lg" variant="outline" className="rounded-full">
                  View Departments
                </Button>
              </Link>
            </div>

            <div className="mt-10 grid max-w-md grid-cols-3 gap-6">
              {[
                { k: STATS.totalProjects + "+", v: "Projects archived" },
                { k: STATS.departments.toString(), v: "Departments" },
                { k: STATS.awards.toString(), v: "Awards & patents" },
              ].map((s) => (
                <div key={s.v}>
                  <div className="font-display text-3xl font-bold text-foreground">{s.k}</div>
                  <div className="mt-1 text-xs uppercase tracking-wide text-muted-foreground">{s.v}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Hero card mosaic */}
          <div className="relative">
            <div className="absolute -inset-8 -z-10 rounded-[3rem] bg-gradient-brand opacity-10 blur-3xl" />
            <div className="grid grid-cols-2 gap-4">
              {featured.slice(0, 4).concat(PROJECTS[3]).slice(0, 4).map((p, i) => (
                <Card
                  key={p.id}
                  className={`glass shadow-elegant border-border/40 ${i % 2 === 0 ? "animate-float" : ""} ${i === 0 ? "col-span-2" : ""}`}
                  style={{ animationDelay: `${i * 0.4}s` }}
                >
                  <CardContent className="p-5">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span className="size-2 rounded-full bg-accent-gold" />
                      {p.department}
                    </div>
                    <h3 className="mt-2 line-clamp-2 font-display text-base font-semibold leading-snug">
                      {p.title}
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-1">
                      {p.technologies.slice(0, 3).map((t) => (
                        <Badge key={t} variant="secondary" className="rounded-full text-[10px]">{t}</Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <section className="border-y border-border/60 bg-card/40">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px overflow-hidden md:grid-cols-4">
          {[
            { icon: BookOpen, label: "Total Projects", value: STATS.totalProjects + "+" },
            { icon: Users, label: "Faculty Guides", value: STATS.guides + "" },
            { icon: Award, label: "Awarded Works", value: STATS.awards + "" },
            { icon: FlaskConical, label: "Active Domains", value: "12" },
          ].map((s) => (
            <div key={s.label} className="flex items-center gap-4 bg-background px-6 py-6">
              <div className="flex size-12 items-center justify-center rounded-xl bg-gradient-brand text-primary-foreground shadow-gold">
                <s.icon className="size-5" />
              </div>
              <div>
                <div className="font-display text-2xl font-bold">{s.value}</div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground">{s.label}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="outline" className="rounded-full">Why ProjectVault</Badge>
          <h2 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Built for an institution that <span className="text-gradient-brand">values its IP</span>.
          </h2>
          <p className="mt-4 text-muted-foreground">
            A modern academic platform that lets students discover innovation while keeping confidential
            project artifacts safely within the department.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featureItems.map((f) => (
            <Card key={f.title} className="group border-border/60 transition-all hover:-translate-y-1 hover:shadow-elegant">
              <CardContent className="p-6">
                <div className="flex size-11 items-center justify-center rounded-xl bg-accent text-accent-foreground transition-colors group-hover:bg-gradient-brand group-hover:text-primary-foreground">
                  <f.icon className="size-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* DEPARTMENTS */}
      <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between">
          <div>
            <Badge variant="outline" className="rounded-full">Departments</Badge>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Seven departments. One repository.
            </h2>
          </div>
          <Link to="/departments" className="hidden text-sm font-medium text-primary hover:underline sm:block">
            View all →
          </Link>
        </div>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {DEPARTMENTS.map((d, i) => (
            <Card key={d} className="border-border/60 transition-all hover:shadow-elegant">
              <CardContent className="flex items-center gap-3 p-5">
                <div className="flex size-10 items-center justify-center rounded-lg bg-gradient-brand text-primary-foreground">
                  <Cpu className="size-4" />
                </div>
                <div>
                  <div className="text-sm font-semibold">{d}</div>
                  <div className="text-xs text-muted-foreground">{[38, 34, 29, 25, 22, 20, 14][i]} projects</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* FEATURED */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between">
          <div>
            <Badge variant="outline" className="rounded-full">Featured</Badge>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Award-winning innovation
            </h2>
          </div>
          <Link to="/projects" className="hidden text-sm font-medium text-primary hover:underline sm:block">
            Browse all projects →
          </Link>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((p) => (
            <Link key={p.id} to="/projects/$id" params={{ id: p.id }}>
              <Card className="group h-full overflow-hidden border-border/60 transition-all hover:-translate-y-1 hover:shadow-elegant">
                <div
                  className="h-36 w-full bg-gradient-brand"
                  style={{
                    backgroundImage:
                      "linear-gradient(135deg, oklch(0.28 0.12 265), oklch(0.42 0.17 265) 60%, oklch(0.78 0.15 78))",
                  }}
                />
                <CardContent className="p-5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">{p.department}</span>
                    <Badge className="rounded-full bg-accent-gold/20 text-accent-gold-foreground border-0">
                      {p.status}
                    </Badge>
                  </div>
                  <h3 className="mt-2 line-clamp-2 font-display text-lg font-semibold leading-snug group-hover:text-primary">
                    {p.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{p.abstract}</p>
                  <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                    <span>Guide: {p.guide}</span>
                    <span>{p.year}</span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-brand p-10 text-primary-foreground shadow-elegant sm:p-14">
          <div className="absolute -right-20 -top-20 size-72 rounded-full bg-accent-gold/30 blur-3xl" />
          <div className="absolute -bottom-24 -left-10 size-72 rounded-full bg-primary-glow/30 blur-3xl" />
          <div className="relative max-w-2xl">
            <h2 className="font-display text-3xl font-bold sm:text-4xl">
              Department staff? Add, manage and archive projects in minutes.
            </h2>
            <p className="mt-3 text-primary-foreground/80">
              Sign in to the staff portal to publish abstracts, upload screenshots, manage authors and
              track innovation analytics for your department.
            </p>
            <div className="mt-6 flex gap-3">
              <Link to="/login">
                <Button size="lg" className="rounded-full bg-accent-gold text-accent-gold-foreground hover:bg-accent-gold/90 shadow-gold">
                  Staff Login
                </Button>
              </Link>
              <Link to="/analytics">
                <Button size="lg" variant="outline" className="rounded-full border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
                  View Analytics
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
