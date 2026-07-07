import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useDeferredValue, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { SiteShell, PageHeader } from "@/components/site/site-shell";
import { searchArchive } from "@/lib/queries.functions";

export const Route = createFileRoute("/search")({
  head: () => ({
    meta: [
      { title: "Search — Praful Rao Archive" },
      { name: "description", content: "Search the Praful Rao archive — photographs, photo essays, and projects." },
      { property: "og:title", content: "Search — Praful Rao Archive" },
      { property: "og:description", content: "Search the archive." },
    ],
  }),
  errorComponent: ({ error }) => <div className="p-10">{error.message}</div>,
  notFoundComponent: () => <div className="p-10">Not found.</div>,
  component: SearchPage,
});

function SearchPage() {
  const [q, setQ] = useState("");
  const deferred = useDeferredValue(q);
  const { data, isFetching } = useQuery({
    queryKey: ["search", deferred],
    queryFn: () => searchArchive({ data: { q: deferred } }),
    enabled: deferred.trim().length > 1,
    placeholderData: (prev) => prev,
  });
  useEffect(() => {
    // focus on mount
    document.getElementById("search-input")?.focus();
  }, []);
  return (
    <SiteShell>
      <PageHeader eyebrow="Search the archive" title="Search" description="Search across photographs, photo essays, and projects." />
      <div className="mx-auto max-w-3xl px-6 md:px-10 py-12">
        <input
          id="search-input"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Type a word — Kanchenjunga, monsoon, 1979…"
          className="w-full border-b border-ink/40 bg-transparent pb-3 font-serif text-3xl md:text-4xl text-ink placeholder:text-ink-soft/50 placeholder:italic focus:outline-none focus:border-ink"
        />
        <p className="mt-3 eyebrow">{isFetching ? "Searching…" : deferred ? "Results" : "Begin typing"}</p>
      </div>
      {data ? (
        <div className="mx-auto max-w-3xl px-6 md:px-10 pb-24 space-y-12">
          <ResultGroup label="Photographs" count={data.photographs.length}>
            {data.photographs.map((p) => (
              <li key={p.id} className="py-2">
                <Link to="/photography/$id" params={{ id: p.id }} className="flex gap-4 items-baseline hover:[&>span:nth-child(2)]:underline underline-offset-4 decoration-rule">
                  <span className="eyebrow tabular-nums shrink-0 w-12">{p.year ?? "—"}</span>
                  <span className="font-serif text-lg text-ink">{p.title}</span>
                </Link>
              </li>
            ))}
          </ResultGroup>
          <ResultGroup label="Photo Essays" count={data.photoEssays.length}>
            {data.photoEssays.map((pe) => (
              <li key={pe.id} className="py-2">
                <Link to="/photo-essays/$slug" params={{ slug: pe.slug }} className="flex gap-4 items-baseline hover:[&>span:nth-child(2)]:underline underline-offset-4 decoration-rule">
                  <span className="eyebrow tabular-nums shrink-0 w-12">{pe.year ?? "—"}</span>
                  <span className="font-serif text-lg text-ink">{pe.title}</span>
                </Link>
              </li>
            ))}
          </ResultGroup>
          <ResultGroup label="Projects" count={data.projects.length}>
            {data.projects.map((p) => (
              <li key={p.id} className="py-2">
                <Link to="/projects/$slug" params={{ slug: p.slug }} className="flex gap-4 items-baseline hover:[&>span:nth-child(2)]:underline underline-offset-4 decoration-rule">
                  <span className="eyebrow tabular-nums shrink-0 w-12">{p.year_start ?? "—"}</span>
                  <span className="font-serif text-lg text-ink">{p.title}</span>
                </Link>
              </li>
            ))}
          </ResultGroup>
        </div>
      ) : null}
    </SiteShell>
  );
}

function ResultGroup({ label, count, children }: { label: string; count: number; children: React.ReactNode }) {
  if (count === 0) return null;
  return (
    <section>
      <div className="flex items-baseline justify-between border-b border-rule pb-2 mb-2">
        <h2 className="font-serif text-xl text-ink">{label}</h2>
        <p className="eyebrow">{count}</p>
      </div>
      <ul className="divide-y divide-rule">{children}</ul>
    </section>
  );
}
