import { createFileRoute, Link } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useMemo, useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { DEPARTMENTS, ACADEMIC_YEARS, DOMAINS, TECHNOLOGIES } from "@/data/projects";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, Sparkles } from "lucide-react";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Browse Projects — ProjectVault" },
      {
        name: "description",
        content:
          "Search and filter final-year engineering projects by department, year, domain and technology.",
      },
    ],
  }),
  component: ProjectsPage,
});

const ANY = "__any__";

type Project = {
  id: string;
  title: string;
  department: string | null;
  academic_year: string | null;
  domain: string | null;
  guide_name: string | null;
  abstract: string | null;
  future_scope: string | null;
  technologies: string | null;
  image_url: string | null;
  created_at: string;
};

function getDepartmentFromUrl() {
  const params = new URLSearchParams(window.location.search);
  return params.get("department") || ANY;
}

function ProjectsPage() {
  const [q, setQ] = useState("");
  const [dept, setDept] = useState<string>(getDepartmentFromUrl());
  const [year, setYear] = useState<string>(ANY);
  const [domain, setDomain] = useState<string>(ANY);
  const [tech, setTech] = useState<string>(ANY);
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setDept(getDepartmentFromUrl());
  }, []);

  useEffect(() => {
    const fetchProjects = async () => {
      setLoading(true);

      const { data, error } = await supabase
        .from("projects")
        .select(
          "id,title,department,academic_year,domain,guide_name,abstract,future_scope,technologies,image_url,created_at"
        )
        .order("created_at", { ascending: false });

      if (error) {
        console.error(error);
        setLoading(false);
        return;
      }

      setProjects(data || []);
      setLoading(false);
    };

    fetchProjects();
  }, []);

  const results = useMemo(() => {
    const ql = q.trim().toLowerCase();

    return projects.filter((p) => {
      const allText = `${p.title || ""} ${p.abstract || ""} ${p.guide_name || ""} ${p.domain || ""}`.toLowerCase();
      const techText = p.technologies || "";

      if (ql && !allText.includes(ql)) return false;
      if (dept !== ANY && p.department !== dept) return false;
      if (year !== ANY && p.academic_year !== year) return false;
      if (domain !== ANY && p.domain !== domain) return false;
      if (tech !== ANY && !techText.toLowerCase().includes(tech.toLowerCase())) return false;

      return true;
    });
  }, [q, dept, year, domain, tech, projects]);

  const clear = () => {
    setQ("");
    setDept(ANY);
    setYear(ANY);
    setDomain(ANY);
    setTech(ANY);
    window.history.replaceState({}, "", "/projects");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="border-b border-border/60 bg-gradient-hero">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <Badge variant="outline" className="rounded-full">
            Project Library
          </Badge>

          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Browse{" "}
            <span className="text-gradient-brand">
              {loading ? "..." : results.length}
            </span>{" "}
            curated projects
          </h1>

          <p className="mt-2 max-w-2xl text-muted-foreground">
            Explore abstracts, technologies, guide details, and future scope of department projects.
          </p>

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

              <FilterSelect
                className="md:col-span-2"
                label="Department"
                value={dept}
                onChange={setDept}
                options={DEPARTMENTS}
              />

              <FilterSelect
                className="md:col-span-2"
                label="Year"
                value={year}
                onChange={setYear}
                options={ACADEMIC_YEARS}
              />

              <FilterSelect
                className="md:col-span-2"
                label="Domain"
                value={domain}
                onChange={setDomain}
                options={DOMAINS}
              />

              <FilterSelect
                className="md:col-span-2"
                label="Technology"
                value={tech}
                onChange={setTech}
                options={TECHNOLOGIES}
              />
            </div>

            <div className="mt-3 flex items-center justify-between text-sm">
              <span className="text-muted-foreground">
                {loading ? "Loading..." : `${results.length} result${results.length !== 1 ? "s" : ""}`}
              </span>

              <Button variant="ghost" size="sm" onClick={clear} className="rounded-full">
                Clear filters
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {loading ? (
          <div className="text-center text-sm text-muted-foreground">
            Loading projects...
          </div>
        ) : results.length === 0 ? (
          <div className="mx-auto max-w-md text-center">
            <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
              <Search className="size-6" />
            </div>

            <h3 className="mt-4 font-display text-xl font-semibold">
              No projects match your filters
            </h3>

            <p className="mt-1 text-sm text-muted-foreground">
              Try clearing some filters or searching with broader terms.
            </p>

            <Button onClick={clear} className="mt-4 rounded-full bg-gradient-brand text-primary-foreground">
              Reset
            </Button>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {results.map((p) => {
              const techList = (p.technologies || "")
                .split(",")
                .map((t) => t.trim())
                .filter(Boolean);

              return (
                <Link
                  key={p.id}
                  to="/projects/$id"
                  params={{ id: p.id }}
                  className="block"
                >
                  <Card className="group h-full overflow-hidden border-border/60 transition-all hover:-translate-y-1 hover:shadow-elegant">
                    <div className="relative h-40 overflow-hidden bg-gradient-brand">
                      {p.image_url ? (
                        <img
                          src={p.image_url}
                          alt={p.title}
                          className="h-full w-full object-cover transition-transform group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-primary-foreground">
                          ProjectVault
                        </div>
                      )}

                      <Badge className="absolute right-3 top-3 rounded-full border-0 bg-accent-gold text-accent-gold-foreground">
                        <Sparkles className="mr-1 size-3" /> Project
                      </Badge>
                    </div>

                    <CardContent className="p-5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">
                          {p.department || "-"}
                        </span>

                        <Badge variant="outline" className="rounded-full text-[10px]">
                          {p.academic_year || "-"}
                        </Badge>
                      </div>

                      <h3 className="mt-2 line-clamp-2 font-display text-lg font-semibold leading-snug group-hover:text-primary">
                        {p.title}
                      </h3>

                      <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">
                        {p.abstract || "No abstract added."}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1">
                        {techList.slice(0, 3).map((t) => (
                          <Badge key={t} variant="secondary" className="rounded-full text-[10px]">
                            {t}
                          </Badge>
                        ))}

                        {techList.length > 3 && (
                          <Badge variant="secondary" className="rounded-full text-[10px]">
                            +{techList.length - 3}
                          </Badge>
                        )}
                      </div>

                      <div className="mt-4 border-t border-border/60 pt-3 text-xs text-muted-foreground">
                        Guide: {p.guide_name || "Not assigned"}
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      <Footer />
    </div>
  );
}

function FilterSelect({
  label,
  value,
  onChange,
  options,
  className,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
  className?: string;
}) {
  return (
    <div className={className}>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger className="rounded-full">
          <SelectValue placeholder={label} />
        </SelectTrigger>

        <SelectContent>
          <SelectItem value={ANY}>All {label}</SelectItem>
          {options.map((o) => (
            <SelectItem key={o} value={o}>
              {o}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}