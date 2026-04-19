import { Badge } from "@/components/ui/badge";
import { Link, Outlet, useLocation } from "@tanstack/react-router";

const NAV_LINKS = [{ to: "/", label: "Leaderboard" }];

export function Layout() {
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      {/* Header */}
      <header
        className="bg-card border-b border-border sticky top-0 z-50"
        style={{ boxShadow: "0 1px 16px rgba(0,0,0,0.4)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link
              to="/"
              className="flex items-center gap-3 group"
              data-ocid="nav-logo"
            >
              <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center shadow-lift transition-smooth group-hover:scale-105">
                <svg
                  viewBox="0 0 24 24"
                  className="w-5 h-5 fill-primary-foreground"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-label="PuckPass logo"
                >
                  <title>PuckPass</title>
                  <ellipse cx="12" cy="16" rx="10" ry="3" opacity="0.3" />
                  <path d="M12 2C9.8 2 8 4.5 8 7.5V14l4 3 4-3V7.5C16 4.5 14.2 2 12 2z" />
                  <ellipse
                    cx="12"
                    cy="8"
                    rx="3"
                    ry="1.5"
                    fill="currentColor"
                    opacity="0.6"
                  />
                </svg>
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-display font-bold text-lg tracking-tight text-foreground">
                  PuckPass
                </span>
                <span className="text-xs text-muted-foreground font-body tracking-wide">
                  Elite Scorers
                </span>
              </div>
            </Link>

            {/* Nav */}
            <nav className="flex items-center gap-1" data-ocid="nav-links">
              {NAV_LINKS.map((link) => {
                const isActive = location.pathname === link.to;
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    className={`px-4 py-2 rounded-md text-sm font-body font-medium transition-smooth ${
                      isActive
                        ? "bg-primary/15 text-primary border-accent-line"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/40"
                    }`}
                    data-ocid={`nav-${link.label.toLowerCase()}`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <Badge
                variant="outline"
                className="ml-3 text-xs border-accent text-accent font-mono animate-pulse"
                data-ocid="nav-live-badge"
              >
                LIVE
              </Badge>
            </nav>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 bg-background">
        <Outlet />
      </main>

      {/* Footer */}
      <footer
        className="bg-card border-t border-border mt-auto"
        data-ocid="footer"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded bg-primary/20 flex items-center justify-center">
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 fill-primary"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path d="M12 2C9.8 2 8 4.5 8 7.5V14l4 3 4-3V7.5C16 4.5 14.2 2 12 2z" />
                </svg>
              </div>
              <span className="text-sm text-muted-foreground font-body">
                <span className="text-foreground font-medium">PuckPass</span> —
                NHL Elite Scorers · 2025-26 Season
              </span>
            </div>
            <p className="text-xs text-muted-foreground font-body">
              © {new Date().getFullYear()}. Built with love using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                  typeof window !== "undefined"
                    ? window.location.hostname
                    : "puckpass",
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:text-primary/80 transition-colors duration-200 underline underline-offset-2"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
