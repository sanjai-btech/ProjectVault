import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent } from "@/components/ui/card";
import { useState } from "react";
import { toast } from "sonner";
import { ArrowRight, KeyRound, Mail, ShieldCheck } from "lucide-react";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Staff Login — ProjectVault" },
      { name: "description", content: "Secure sign-in for department staff and project coordinators." },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const nav = useNavigate();
  const [email, setEmail] = useState("coordinator@college.edu");
  const [password, setPassword] = useState("demo1234");
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({
  email,
  password,
});

if (error) {
  toast.error("Invalid email or password");
  setLoading(false);
  return;
}

toast.success("Login successful");
nav({ to: "/admin" });
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Brand side */}
      <div className="relative hidden overflow-hidden bg-gradient-brand text-primary-foreground lg:flex lg:flex-col lg:justify-between">
        <div className="absolute -right-32 -top-32 size-96 rounded-full bg-accent-gold/30 blur-3xl" />
        <div className="absolute -bottom-32 -left-20 size-96 rounded-full bg-primary-glow/30 blur-3xl" />
        <div className="relative p-10">
          <Link to="/"><Logo textClassName="text-primary-foreground bg-none bg-clip-border [-webkit-text-fill-color:initial]" /></Link>
        </div>
        <div className="relative space-y-6 p-10">
          <h1 className="font-display text-4xl font-bold leading-tight">
            The department's archive of <span className="text-accent-gold">innovation</span>.
          </h1>
          <p className="max-w-md text-primary-foreground/80">
            Manage curated final-year project records, upload screenshots and track the innovation pulse
            of your department — all from one elegant dashboard.
          </p>
          <ul className="space-y-2 text-sm text-primary-foreground/85">
            <li className="flex items-center gap-2"><ShieldCheck className="size-4 text-accent-gold" /> Source code & reports stay private to staff.</li>
            <li className="flex items-center gap-2"><ShieldCheck className="size-4 text-accent-gold" /> Real-time innovation analytics.</li>
            <li className="flex items-center gap-2"><ShieldCheck className="size-4 text-accent-gold" /> Built for HODs, faculty and coordinators.</li>
          </ul>
        </div>
        <div className="relative p-10 text-xs text-primary-foreground/60">
          © {new Date().getFullYear()} ProjectVault — Academic Innovation Platform
        </div>
      </div>

      {/* Form side */}
      <div className="flex flex-col items-center justify-center bg-background px-6 py-12">
        <div className="w-full max-w-md">
          <div className="mb-8 lg:hidden">
            <Logo />
          </div>
          <Card className="border-border/60 shadow-elegant">
            <CardContent className="p-8">
              <h2 className="font-display text-2xl font-bold">Staff sign-in</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Enter your institutional credentials to access the admin portal.
              </p>
              <form onSubmit={submit} className="mt-6 space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Institutional email</Label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                    <Input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="pl-10" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <KeyRound className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                    <Input id="password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="pl-10" />
                  </div>
                </div>
                <Button type="submit" disabled={loading} className="w-full rounded-full bg-gradient-brand text-primary-foreground shadow-elegant">
                  {loading ? "Signing in…" : <>Sign in <ArrowRight className="ml-1 size-4" /></>}
                </Button>
              </form>
              <div className="mt-6 rounded-xl bg-accent/60 p-3 text-xs text-muted-foreground">
                <strong className="text-foreground">Demo mode:</strong> credentials are pre-filled. No real
                authentication is performed.
              </div>
              <p className="mt-6 text-center text-sm text-muted-foreground">
                Are you a student? <Link to="/projects" className="font-medium text-primary hover:underline">Browse projects</Link>
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
