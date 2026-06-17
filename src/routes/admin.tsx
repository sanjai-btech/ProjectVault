import { createFileRoute, Link, Outlet, useRouterState, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Logo } from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import {
  BarChart3,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  PlusCircle,
  Settings,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin Portal — ProjectVault" },
      { name: "description", content: "Department staff portal to manage project records." },
    ],
  }),
  component: AdminLayout,
});

const NAV = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { to: "/admin/projects", label: "Manage Projects", icon: FolderKanban, exact: false },
  { to: "/admin/new", label: "Add Project", icon: PlusCircle, exact: false },
  { to: "/admin/analytics", label: "Analytics", icon: BarChart3, exact: false },
];

function AdminLayout() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const navigate = useNavigate();
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [userEmail, setUserEmail] = useState("");

  useEffect(() => {
    const checkUser = async () => {
      const { data } = await supabase.auth.getSession();

      if (!data.session) {
        navigate({ to: "/login" });
        return;
      }

      setUserEmail(data.session.user.email || "");
      setCheckingAuth(false);
    };

    checkUser();
  }, [navigate]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate({ to: "/login" });
  };

  if (checkingAuth) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-muted/40">
        <p className="text-sm text-muted-foreground">Checking login...</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-muted/40">
      {/* Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col bg-sidebar text-sidebar-foreground lg:flex">
        <div className="border-b border-sidebar-border p-5">
          <Link to="/">
            <Logo
              size={32}
              textClassName="text-sidebar-foreground bg-none bg-clip-border [-webkit-text-fill-color:initial]"
              subtitle="Admin Portal"
            />
          </Link>
        </div>

        <nav className="flex-1 space-y-1 p-3">
          {NAV.map((n) => {
            const active = n.exact ? pathname === n.to : pathname.startsWith(n.to);
            return (
              <Link
                key={n.to}
                to={n.to}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  active
                    ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-gold"
                    : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                )}
              >
                <n.icon className="size-4" />
                {n.label}
              </Link>
            );
          })}
        </nav>

        <div className="space-y-2 border-t border-sidebar-border p-3">
          <div className="flex items-center gap-3 rounded-lg bg-sidebar-accent p-3">
            <div className="flex size-9 items-center justify-center rounded-full bg-sidebar-primary text-sidebar-primary-foreground font-semibold">
              C
            </div>

            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-medium">Dr. Coordinator</div>
              <div className="truncate text-xs text-sidebar-foreground/60">
                {userEmail}
              </div>
            </div>

            <button
              onClick={handleLogout}
              aria-label="Sign out"
              className="text-sidebar-foreground/70 hover:text-sidebar-foreground"
            >
              <LogOut className="size-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b border-border/60 bg-background/80 px-4 backdrop-blur sm:px-8">
          <div className="lg:hidden">
            <Link to="/">
              <Logo size={28} subtitle="Admin" />
            </Link>
          </div>

          <div className="hidden lg:block">
            <h1 className="font-display text-lg font-semibold">Department Admin</h1>
            <p className="text-xs text-muted-foreground">
              Manage projects, screenshots and analytics.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="rounded-full hidden sm:inline-flex">
              <Users className="mr-1 size-3.5" /> Faculty
            </Button>

            <Button variant="outline" size="sm" className="rounded-full hidden sm:inline-flex">
              <Settings className="mr-1 size-3.5" /> Settings
            </Button>

            <ThemeToggle />
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}