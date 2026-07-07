import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery, queryOptions } from "@tanstack/react-query";
import { useState, useMemo } from "react";
import { SiteShell, PageHeader } from "@/components/site/site-shell";
import { listPhotographs } from "@/lib/queries.functions";

const photoQuery = queryOptions({
  queryKey: ["photographs"],
  queryFn: () => listPhotographs(),
});

export const Route = createFileRoute("/photography/")({
  head: () => ({
    meta: [
      { title: "Photography — Praful Rao Archive" },
      { name: "description", content: "Photographs from fifty years of looking at the Eastern Himalayas — landscape, community, environment, and fine art work by Praful Rao." },
      { property: "og:title", content: "Photography — Praful Rao Archive" },
      { property: "og:description", content: "Fifty years of photographs from the Eastern Himalayas." },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(photoQuery),
  errorComponent: ({ error }) => <div className="p-10">{error.message}</div>,
  notFoundComponent: () => <div className="p-10">Not found.</div>,
  component: PhotographyPage,
});

function PhotographyPage() {
  const { data } = useSuspenseQuery(photoQuery);
  const [cat, setCat] = useState<string | null>(null);
  const filtered = useMemo(
    () => (cat ? data.photographs.filter((p) => p.category_id === cat) : data.photographs),
    [cat, data.photographs],
  );
  return (
    <SiteShell>
      <PageHeader
        eyebrow={`${data.photographs.length} plates · 1968 – Present`}
        title="Photography"
        description="Selected from contact sheets, hard drives, and the long drawer of negatives in the studio at Kalimpong."
      />
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 py-8 border-b border-rule">
        <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
          <p className="eyebrow">Filter</p>
          <button
            onClick={() => setCat(null)}
            className={"eyebrow transition-colors " + (cat === null ? "text-ink underline underline-offset-4 decoration-ink" : "hover:text-ink")}
          >
            All
          </button>
          {data.categories.filter(c => c.kind === "photography").map((c) => (
            <button
              key={c.id}
              onClick={() => setCat(c.id)}
              className={"eyebrow transition-colors " + (cat === c.id ? "text-ink underline underline-offset-4 decoration-ink" : "hover:text-ink")}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>
      <section className="mx-auto max-w-[1400px] px-6 md:px-10 py-12">
        <div className="grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p, i) => (
            <Link key={p.id} to="/photography/$id" params={{ id: p.id }} className="group block">
              <div className="overflow-hidden bg-ink/5">
                <img
                  src={p.image_url}
                  alt={p.title}
                  loading="lazy"
                  className="w-full h-auto aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                />
              </div>
              <div className="mt-4">
                <p className="eyebrow">№ {String(i + 1).padStart(3, "0")}</p>
                <p className="mt-1.5 font-serif text-lg leading-snug text-ink">
                  {p.title}{p.year ? <span className="text-ink-soft">, {p.year}</span> : null}
                </p>
                {p.location ? (
                  <p className="mt-0.5 text-sm italic font-serif text-ink-soft">{p.location}</p>
                ) : null}
              </div>
            </Link>
          ))}
        </div>
        {filtered.length === 0 ? (
          <p className="py-24 text-center text-ink-soft font-serif italic">No photographs in this category yet.</p>
        ) : null}
      </section>
    </SiteShell>
  );
}