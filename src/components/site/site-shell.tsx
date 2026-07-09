import { Link, useRouterState } from "@tanstack/react-router";
import type { ReactNode } from "react";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/photography", label: "Photography" },
  { to: "/photo-essays", label: "Photo Essays" },
  { to: "/projects", label: "Projects" },
  { to: "/archive", label: "Archive" },
] as const;

export function SiteHeader() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <header className="border-b border-rule bg-paper">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="flex items-center justify-between py-5">
          <Link to="/" className="group flex items-baseline gap-3">
            <span className="font-serif text-2xl md:text-[26px] leading-none tracking-tight text-ink">
              Praful Rao
            </span>
            <span className="eyebrow hidden sm:inline">Archive</span>
          </Link>
          <div className="flex items-center gap-5">
            <Link to="/search" className="eyebrow hover:text-ink transition-colors">
              Search
            </Link>
          </div>
        </div>
        <nav className="flex flex-wrap items-center gap-x-7 gap-y-2 border-t border-rule py-3 -mt-px">
          {NAV.map((item) => {
            const active =
              item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={
                  "eyebrow transition-colors " +
                  (active ? "text-ink" : "hover:text-ink")
                }
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-rule bg-paper-deep/40">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 py-16">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-serif text-3xl text-ink leading-tight">
              An archive of a lifetime of seeing.
            </p>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-soft">
              Kalimpong, in the Eastern Himalayas. Photographs, photo essays, and
              projects accumulated since 1968.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="eyebrow mb-4">The Archive</p>

            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/photography" className="text-ink hover:underline">
                  Photography
                </Link>
              </li>

              <li>
                <Link to="/photo-essays" className="text-ink hover:underline">
                  Photo Essays
                </Link>
              </li>

              <li>
                <Link to="/projects" className="text-ink hover:underline">
                  Projects
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="eyebrow mb-4">Index</p>

            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/archive" className="text-ink hover:underline">
                  Full Archive
                </Link>
              </li>

              <li>
                <Link to="/search" className="text-ink hover:underline">
                  Search
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="eyebrow mb-4">About</p>

            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/about" className="text-ink hover:underline">
                  About Praful
                </Link>
              </li>

              <li>
                <Link
                  to="/auth"
                  className="text-ink-soft hover:text-ink hover:underline"
                >
                  Editor sign in
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-baseline justify-between gap-4 border-t border-rule pt-6">
          <p className="eyebrow">Compiled in Kalimpong · MMXXVI</p>
          <p className="eyebrow">An Archive</p>
        </div>
      </div>
    </footer>
  );
}

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-paper text-ink">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <header className="border-b border-rule">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 py-16 md:py-24">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-6 font-serif text-5xl md:text-7xl leading-[0.95] text-ink max-w-4xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-8 max-w-2xl text-lg md:text-xl text-ink-soft leading-relaxed font-serif italic">
            {description}
          </p>
        ) : null}
      </div>
    </header>
  );
}
