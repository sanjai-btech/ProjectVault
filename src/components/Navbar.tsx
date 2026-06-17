import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { Button } from "@/components/ui/button";
import { Bell, Search } from "lucide-react";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 glass">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="shrink-0">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {[
            { to: "/", label: "Home" },
            { to: "/projects", label: "Browse Projects" },
            { to: "/departments", label: "Departments" },
            { to: "/analytics", label: "Analytics" },
          ].map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeProps={{ className: "text-foreground bg-accent" }}
              inactiveProps={{ className: "text-muted-foreground" }}
              activeOptions={{ exact: item.to === "/" }}
              className="rounded-full px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="rounded-full hidden sm:inline-flex" aria-label="Search">
            <Search className="size-4" />
          </Button>
          <Button variant="ghost" size="icon" className="rounded-full relative hidden sm:inline-flex" aria-label="Notifications">
            <Bell className="size-4" />
            <span className="absolute top-2 right-2 size-1.5 rounded-full bg-accent-gold" />
          </Button>
          <ThemeToggle />
          <Link to="/login">
            <Button className="ml-1 rounded-full bg-gradient-brand text-primary-foreground hover:opacity-95 shadow-elegant">
              Staff Login
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
