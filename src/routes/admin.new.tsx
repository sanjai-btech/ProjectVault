import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ACADEMIC_YEARS, DEPARTMENTS, DOMAINS, TECHNOLOGIES } from "@/data/projects";
import { useState } from "react";
import { toast } from "sonner";
import { ImagePlus, Save } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/admin/new")({
  component: AddProject,
});

function AddProject() {
  const nav = useNavigate();

  const [title, setTitle] = useState("");
  const [department, setDepartment] = useState("");
  const [academicYear, setAcademicYear] = useState("");
  const [domain, setDomain] = useState("");
  const [guideName, setGuideName] = useState("");
  const [abstract, setAbstract] = useState("");
  const [futureScope, setFutureScope] = useState("");
  const [techs, setTechs] = useState<string[]>([]);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState("");
  const [loading, setLoading] = useState(false);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size should be below 5MB");
      return;
    }

    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const uploadImage = async () => {
    if (!imageFile) return null;

    const fileExt = imageFile.name.split(".").pop();
    const fileName = `${Date.now()}-${Math.random()
      .toString(36)
      .substring(2)}.${fileExt}`;

    const filePath = `projects/${fileName}`;

    const { error } = await supabase.storage
      .from("project-images")
      .upload(filePath, imageFile);

    if (error) {
      console.error(error);
      throw new Error("Image upload failed");
    }

    const { data } = supabase.storage
      .from("project-images")
      .getPublicUrl(filePath);

    return data.publicUrl;
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      let imageUrl = null;

      if (imageFile) {
        imageUrl = await uploadImage();
      }

      const { error } = await supabase.from("projects").insert({
        title,
        department,
        academic_year: academicYear,
        domain,
        guide_name: guideName,
        abstract,
        future_scope: futureScope,
        technologies: techs.join(", "),
        image_url: imageUrl,
      });

      if (error) {
        console.error(error);
        toast.error("Failed to add project");
        setLoading(false);
        return;
      }

      toast.success("Project added to Supabase");
      setLoading(false);
      nav({ to: "/admin/projects" });
    } catch (err) {
      console.error(err);
      toast.error("Failed to upload image");
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <Badge variant="outline" className="rounded-full">New record</Badge>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight">Add Project</h1>
        <p className="text-sm text-muted-foreground">
          Publish a new final-year project to the department vault.
        </p>
      </div>

      <form onSubmit={submit} className="grid gap-6 lg:grid-cols-3">
        <Card className="border-border/60 lg:col-span-2">
          <CardContent className="space-y-5 p-6">
            <Field label="Project Title">
              <Input
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. AI-Driven Crop Yield Forecasting"
              />
            </Field>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Department">
                <SelectBox
                  value={department}
                  onChange={setDepartment}
                  options={DEPARTMENTS}
                  placeholder="Select department"
                />
              </Field>

              <Field label="Academic Year">
                <SelectBox
                  value={academicYear}
                  onChange={setAcademicYear}
                  options={ACADEMIC_YEARS}
                  placeholder="Select year"
                />
              </Field>

              <Field label="Domain">
                <SelectBox
                  value={domain}
                  onChange={setDomain}
                  options={DOMAINS}
                  placeholder="Select domain"
                />
              </Field>

              <Field label="Guide Name">
                <Input
                  required
                  value={guideName}
                  onChange={(e) => setGuideName(e.target.value)}
                  placeholder="Dr. ..."
                />
              </Field>
            </div>

            <Field label="Abstract">
              <Textarea
                rows={5}
                required
                value={abstract}
                onChange={(e) => setAbstract(e.target.value)}
                placeholder="Write a clear, structured abstract…"
              />
            </Field>

            <Field label="Future Scope">
              <Textarea
                rows={3}
                value={futureScope}
                onChange={(e) => setFutureScope(e.target.value)}
                placeholder="What can this project become next?"
              />
            </Field>

            <Field label="Technologies">
              <div className="flex flex-wrap gap-2">
                {TECHNOLOGIES.map((t) => {
                  const active = techs.includes(t);
                  return (
                    <button
                      type="button"
                      key={t}
                      onClick={() =>
                        setTechs((x) =>
                          active ? x.filter((y) => y !== t) : [...x, t]
                        )
                      }
                      className={
                        "rounded-full border px-3 py-1 text-xs transition-colors " +
                        (active
                          ? "bg-gradient-brand text-primary-foreground border-transparent shadow-elegant"
                          : "border-border bg-background hover:bg-accent")
                      }
                    >
                      {t}
                    </button>
                  );
                })}
              </div>
            </Field>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="border-border/60">
            <CardContent className="space-y-4 p-6">
              <h3 className="font-display text-base font-semibold">Project Image</h3>

              <label className="group flex aspect-[4/3] cursor-pointer flex-col items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary">
                {imagePreview ? (
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <>
                    <ImagePlus className="size-6" />
                    <span className="mt-2 text-xs uppercase tracking-wider">
                      Upload Image
                    </span>
                  </>
                )}

                <input
                  type="file"
                  accept="image/png,image/jpeg,image/jpg"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>

              <p className="text-xs text-muted-foreground">
                PNG, JPG up to 5MB. This image will be shown in project cards.
              </p>
            </CardContent>
          </Card>

          <Card className="border-accent-gold/30 bg-accent-gold/5">
            <CardContent className="p-6">
              <h3 className="font-display text-base font-semibold">Confidential Artifacts</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Source code, reports and datasets uploaded here remain restricted to staff only.
              </p>
              <Button type="button" variant="outline" className="mt-4 w-full rounded-full">
                Attach private files
              </Button>
            </CardContent>
          </Card>

          <Button
            type="submit"
            size="lg"
            disabled={loading}
            className="w-full rounded-full bg-gradient-brand text-primary-foreground shadow-elegant"
          >
            <Save className="mr-1 size-4" />
            {loading ? "Publishing..." : "Publish to Vault"}
          </Button>
        </div>
      </form>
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

function SelectBox({
  options,
  placeholder,
  value,
  onChange,
}: {
  options: string[];
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {options.map((o) => (
          <SelectItem key={o} value={o}>
            {o}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}