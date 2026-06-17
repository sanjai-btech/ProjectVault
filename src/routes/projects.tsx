import { createFileRoute, Link } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useMemo, useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { PROJECTS, DEPARTMENTS, ACADEMIC_YEARS, DOMAINS, TECHNOLOGIES } from "@/data/projects";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Eye, Search, Sparkles, Users } from "lucide-react";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Browse Projects — ProjectVault" },
      { name: "description", content: "Search and filter final-year engineering projects by department, year, domain and technology." },
    ],
  }),
  component: ProjectsPage,
});

const ANY = "__any__";

function ProjectsPage() {
  const [q, setQ] = useState("");
  const [dept, setDept] = useState<string>(ANY);
  const [year, setYear] = useState<string>(ANY);
  const [domain, setDomain] = useState<string>(ANY);
  const [tech, setTech] = useState<string>(ANY);

  const results = useMemo(() => {
    const ql = q.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      if (ql && !`${p.title} ${p.abstract} ${p.guide}`.toLowerCase().includes(ql)) return false;
      if (dept !== ANY && p.department !== dept) return false;
      if (year !== ANY && p.year !== year) return false;
      if (domain !== ANY && p.domain !== domain) return false;
      if (tech !== ANY && !p.technologies.includes(tech)) return false;
      return true;
    });
  }, [q, dept, year, domain, tech]);

  const clear = () => { setQ(""); setDept(ANY); setYear(ANY); setDomain(ANY); setTech(ANY); };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      {/* Hero */}
      <section className="border-b border-border/60 bg-gradient-hero">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <Badge variant="outline" className="rounded-full">Project Library</Badge>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Browse <span className="text-gradient-brand">{PROJECTS.length}+</span> curated projects
          </h1>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            Explore abstracts, technologies and future scope. Source code, reports and datasets remain
            with the department.
          </p>

          {/* Filters */}
          <div className="mt-8 glass rounded-2xl p-4 shadow-elegant">
            <div className="grid gap-3 md:grid-cols-12">
              <div className="relative md:col-span-4">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search projects, guides, abstracts…"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  className="rounded-full pl-10"
                />
              </div>
              <FilterSelect className="md:col-span-2" label="Department" value={dept} onChange={setDept} options={DEPARTMENTS} />
              <FilterSelect className="md:col-span-2" label="Year" value={year} onChange={setYear} options={ACADEMIC_YEARS} />
              <FilterSelect className="md:col-span-2" label="Domain" value={domain} onChange={setDomain} options={DOMAINS} />
              <FilterSelect className="md:col-span-2" label="Technology" value={tech} onChange={setTech} options={TECHNOLOGIES} />
            </div>
            <div className="mt-3 flex items-center justify-between text-sm">
              <span className="text-muted-foreground">{results.length} result{results.length !== 1 && "s"}</span>
              <Button variant="ghost" size="sm" onClick={clear} className="rounded-full">Clear filters</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {results.length === 0 ? (
          <div className="mx-auto max-w-md text-center">
            <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
              <Search className="size-6" />
            </div>
            <h3 className="mt-4 font-display text-xl font-semibold">No projects match your filters</h3>
            <p className="mt-1 text-sm text-muted-foreground">Try clearing some filters or searching with broader terms.</p>
            <Button onClick={clear} className="mt-4 rounded-full bg-gradient-brand text-primary-foreground">Reset</Button>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {results.map((p) => (
              <Link key={p.id} to="/projects/$id" params={{ id: p.id }} className="block">
                <Card className="group h-full overflow-hidden border-border/60 transition-all hover:-translate-y-1 hover:shadow-elegant">
                  <div className="relative h-28 bg-gradient-brand">
                    {p.featured && (
                      <Badge className="absolute right-3 top-3 rounded-full border-0 bg-accent-gold text-accent-gold-foreground">
                        <Sparkles className="mr-1 size-3" /> Featured
                      </Badge>
                    )}
                  </div>
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">{p.department}</span>
                      <Badge variant="outline" className="rounded-full text-[10px]">{p.year}</Badge>
                    </div>
                    <h3 className="mt-2 line-clamp-2 font-display text-lg font-semibold leading-snug group-hover:text-primary">
                      {p.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{p.abstract}</p>
                    <div className="mt-4 flex flex-wrap gap-1">
                      {p.technologies.slice(0, 3).map((t) => (
                        <Badge key={t} variant="secondary" className="rounded-full text-[10px]">{t}</Badge>
                      ))}
                      {p.technologies.length > 3 && (
                        <Badge variant="secondary" className="rounded-full text-[10px]">+{p.technologies.length - 3}</Badge>
                      )}
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-border/60 pt-3 text-xs text-muted-foreground">
                      <span className="truncate">Guide: {p.guide}</span>
                      <span className="flex items-center gap-3">
                        <span className="flex items-center gap-1"><Users className="size-3" />{p.teamSize}</span>
                        <span className="flex items-center gap-1"><Eye className="size-3" />{p.views}</span>
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </section>

      <Footer />
    </div>
  );
}

function FilterSelect({
  label, value, onChange, options, className,
}: { label: string; value: string; onChange: (v: string) => void; options: string[]; className?: string }) {
  return (
    <div className={className}>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger className="rounded-full">
          <SelectValue placeholder={label} />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={ANY}>All {label}</SelectItem>
          {options.map((o) => (
            <SelectItem key={o} value={o}>{o}</SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
