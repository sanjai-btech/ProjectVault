import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border/60 bg-card/40">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Logo />
            <p className="mt-4 max-w-md text-sm text-muted-foreground">
              ProjectVault is the official department project repository — a curated archive of
              final-year innovation, research outcomes, and academic excellence across all
              engineering departments.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-foreground">Explore</h4>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>Browse Projects</li>
              <li>Departments</li>
              <li>Featured Innovations</li>
              <li>Analytics</li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-foreground">Institution</h4>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>About the College</li>
              <li>Research & Innovation Cell</li>
              <li>Industry Collaborations</li>
              <li>Contact Faculty</li>
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} ProjectVault · An Academic Innovation Platform</span>
          <span>Built for faculty, students & department coordinators.</span>
        </div>
      </div>
    </footer>
  );
}
