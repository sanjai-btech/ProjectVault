import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { useEffect, useState } from "react";
import { Edit3, Search, Trash2, X, Save } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/projects")({
  component: ManageProjects,
});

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

function ManageProjects() {
  const [q, setQ] = useState("");
  const [items, setItems] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDepartment, setEditDepartment] = useState("");
  const [editAcademicYear, setEditAcademicYear] = useState("");
  const [editDomain, setEditDomain] = useState("");
  const [editGuideName, setEditGuideName] = useState("");
  const [editAbstract, setEditAbstract] = useState("");
  const [editFutureScope, setEditFutureScope] = useState("");
  const [editTechnologies, setEditTechnologies] = useState("");
  const [updating, setUpdating] = useState(false);

  const fetchProjects = async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from("projects")
      .select("id,title,department,academic_year,domain,guide_name,abstract,future_scope,technologies,image_url,created_at")
      .order("created_at", { ascending: false });

    if (error) {
      toast.error("Failed to load projects");
      console.error(error);
      setLoading(false);
      return;
    }

    setItems(data || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const filtered = items.filter((p) =>
    `${p.title || ""} ${p.department || ""} ${p.guide_name || ""} ${p.domain || ""}`
      .toLowerCase()
      .includes(q.toLowerCase())
  );

  const openEdit = (project: Project) => {
    setEditingProject(project);
    setEditTitle(project.title || "");
    setEditDepartment(project.department || "");
    setEditAcademicYear(project.academic_year || "");
    setEditDomain(project.domain || "");
    setEditGuideName(project.guide_name || "");
    setEditAbstract(project.abstract || "");
    setEditFutureScope(project.future_scope || "");
    setEditTechnologies(project.technologies || "");
  };

  const closeEdit = () => {
    setEditingProject(null);
  };

  const updateProject = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!editingProject) return;

    setUpdating(true);

    const { error } = await supabase
      .from("projects")
      .update({
        title: editTitle,
        department: editDepartment,
        academic_year: editAcademicYear,
        domain: editDomain,
        guide_name: editGuideName,
        abstract: editAbstract,
        future_scope: editFutureScope,
        technologies: editTechnologies,
      })
      .eq("id", editingProject.id);

    if (error) {
      toast.error("Failed to update project");
      console.error(error);
      setUpdating(false);
      return;
    }

    setItems((prev) =>
      prev.map((p) =>
        p.id === editingProject.id
          ? {
              ...p,
              title: editTitle,
              department: editDepartment,
              academic_year: editAcademicYear,
              domain: editDomain,
              guide_name: editGuideName,
              abstract: editAbstract,
              future_scope: editFutureScope,
              technologies: editTechnologies,
            }
          : p
      )
    );

    toast.success("Project updated successfully");
    setUpdating(false);
    closeEdit();
  };

  const remove = async (id: string) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this project?");
    if (!confirmDelete) return;

    const { error } = await supabase.from("projects").delete().eq("id", id);

    if (error) {
      toast.error("Failed to delete project");
      console.error(error);
      return;
    }

    setItems((x) => x.filter((p) => p.id !== id));
    toast.success("Project deleted successfully");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge variant="outline" className="rounded-full">Records</Badge>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight">Manage Projects</h1>
          <p className="text-sm text-muted-foreground">
            Edit, archive or delete project records in the department vault.
          </p>
        </div>
      </div>

      <Card className="border-border/60">
        <CardContent className="p-6">
          <div className="relative max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search projects…"
              className="rounded-full pl-10"
            />
          </div>

          <div className="mt-6 overflow-hidden rounded-xl border border-border/60">
            <table className="w-full text-sm">
              <thead className="bg-muted/60 text-xs uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-4 py-3 text-left">Title</th>
                  <th className="px-4 py-3 text-left">Department</th>
                  <th className="px-4 py-3 text-left">Year</th>
                  <th className="px-4 py-3 text-left">Guide</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>

              <tbody>
                {loading && (
                  <tr>
                    <td colSpan={5} className="px-4 py-10 text-center text-muted-foreground">
                      Loading projects...
                    </td>
                  </tr>
                )}

                {!loading &&
                  filtered.map((p) => (
                    <tr key={p.id} className="border-t border-border/60 hover:bg-accent/40">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          {p.image_url ? (
                            <img
                              src={p.image_url}
                              alt={p.title}
                              className="h-12 w-16 rounded-md border object-cover"
                            />
                          ) : (
                            <div className="flex h-12 w-16 items-center justify-center rounded-md border text-xs text-muted-foreground">
                              No Image
                            </div>
                          )}

                          <div>
                            <div className="font-medium">{p.title}</div>
                            <div className="text-xs text-muted-foreground">{p.domain}</div>
                          </div>
                        </div>
                      </td>

                      <td className="px-4 py-3 text-muted-foreground">
                        {p.department || "-"}
                      </td>

                      <td className="px-4 py-3 text-muted-foreground">
                        {p.academic_year || "-"}
                      </td>

                      <td className="px-4 py-3">
                        <Badge className="rounded-full bg-accent-gold/20 text-accent-gold-foreground border-0">
                          {p.guide_name || "Not assigned"}
                        </Badge>
                      </td>

                      <td className="px-4 py-3">
                        <div className="flex justify-end gap-1">
                          <Button variant="ghost" size="icon" onClick={() => openEdit(p)}>
                            <Edit3 className="size-4" />
                          </Button>

                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-destructive hover:text-destructive"
                            onClick={() => remove(p.id)}
                          >
                            <Trash2 className="size-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}

                {!loading && filtered.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-4 py-10 text-center text-muted-foreground">
                      No projects found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {editingProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <Card className="w-full max-w-2xl border-border/60">
            <CardContent className="max-h-[90vh] overflow-y-auto p-6">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <h2 className="font-display text-2xl font-bold">Edit Project</h2>
                  <p className="text-sm text-muted-foreground">
                    Update project details and save changes.
                  </p>
                </div>

                <Button variant="ghost" size="icon" onClick={closeEdit}>
                  <X className="size-4" />
                </Button>
              </div>

              <form onSubmit={updateProject} className="space-y-4">
                <Field label="Project Title">
                  <Input
                    required
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                  />
                </Field>

                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Department">
                    <Input
                      value={editDepartment}
                      onChange={(e) => setEditDepartment(e.target.value)}
                    />
                  </Field>

                  <Field label="Academic Year">
                    <Input
                      value={editAcademicYear}
                      onChange={(e) => setEditAcademicYear(e.target.value)}
                    />
                  </Field>

                  <Field label="Domain">
                    <Input value={editDomain} onChange={(e) => setEditDomain(e.target.value)} />
                  </Field>

                  <Field label="Guide Name">
                    <Input
                      value={editGuideName}
                      onChange={(e) => setEditGuideName(e.target.value)}
                    />
                  </Field>
                </div>

                <Field label="Abstract">
                  <Textarea
                    rows={4}
                    value={editAbstract}
                    onChange={(e) => setEditAbstract(e.target.value)}
                  />
                </Field>

                <Field label="Future Scope">
                  <Textarea
                    rows={3}
                    value={editFutureScope}
                    onChange={(e) => setEditFutureScope(e.target.value)}
                  />
                </Field>

                <Field label="Technologies">
                  <Input
                    value={editTechnologies}
                    onChange={(e) => setEditTechnologies(e.target.value)}
                    placeholder="React, Supabase, AI"
                  />
                </Field>

                <div className="flex justify-end gap-2 pt-3">
                  <Button type="button" variant="outline" onClick={closeEdit}>
                    Cancel
                  </Button>

                  <Button type="submit" disabled={updating}>
                    <Save className="mr-1 size-4" />
                    {updating ? "Saving..." : "Save Changes"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <Label className="text-xs uppercase tracking-wider text-muted-foreground">
        {label}
      </Label>
      {children}
    </div>
  );
}