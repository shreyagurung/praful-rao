import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery, queryOptions } from "@tanstack/react-query";
import { SiteShell, PageHeader } from "@/components/site/site-shell";
import { listArchive } from "@/lib/queries.functions";

const q = queryOptions({ queryKey: ["archive"], queryFn: () => listArchive() });

export const Route = createFileRoute("/archive")({
  head: () => ({
    meta: [
      { title: "Archive Index — Praful Rao" },
      { name: "description", content: "A complete index of the Praful Rao archive — every photograph, photo essay, project, and collection, in chronological order." },
      { property: "og:title", content: "Archive Index — Praful Rao" },
      { property: "og:description", content: "A complete index of the archive." },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(q),
  errorComponent: ({ error }) => <div className="p-10">{error.message}</div>,
  notFoundComponent: () => <div className="p-10">Not found.</div>,
  component: ArchivePage,
});

function ArchivePage() {
  const { data } = useSuspenseQuery(q);
  const total = data.photographs.length + data.photoEssays.length + data.projects.length;
  return (
    <SiteShell>
      <PageHeader
        eyebrow={`${total} entries`}
        title="The Archive"
        description="A complete, chronological index of everything in this archive. Use this page as one would use the back-matter of a book."
      />
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 py-16 grid gap-16 lg:grid-cols-2">
        <Section title="Photographs" count={data.photographs.length}>
          <ul className="divide-y divide-rule">
            {data.photographs.map((p) => (
              <li key={p.id} className="py-3">
                <Link to="/photography/$id" params={{ id: p.id }} className="grid grid-cols-[3rem_1fr_auto] items-baseline gap-4 hover:[&>span:nth-child(2)]:underline underline-offset-4 decoration-rule">
                  <span className="eyebrow tabular-nums">{p.year ?? "—"}</span>
                  <span className="font-serif text-base md:text-lg text-ink">{p.title}</span>
                  <span className="text-xs italic font-serif text-ink-soft text-right max-w-[40%]">{p.location ?? ""}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
        <Section title="Photo Essays" count={data.photoEssays.length}>
          <ul className="divide-y divide-rule">
            {data.photoEssays.map((pe) => (
              <li key={pe.id} className="py-3">
                <Link to="/photo-essays/$slug" params={{ slug: pe.slug }} className="grid grid-cols-[3rem_1fr] gap-4 items-baseline hover:[&>span:nth-child(2)]:underline underline-offset-4 decoration-rule">
                  <span className="eyebrow tabular-nums">{pe.year ?? "—"}</span>
                  <span className="font-serif text-base md:text-lg text-ink">{pe.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
        <Section title="Projects" count={data.projects.length}>
          <ul className="divide-y divide-rule">
            {data.projects.map((p) => (
              <li key={p.id} className="py-3">
                <Link to="/projects/$slug" params={{ slug: p.slug }} className="grid grid-cols-[5rem_1fr] gap-4 items-baseline hover:[&>span:nth-child(2)]:underline underline-offset-4 decoration-rule">
                  <span className="eyebrow tabular-nums">{p.year_start}{p.year_end ? `–${p.year_end}` : "—"}</span>
                  <span className="font-serif text-base md:text-lg text-ink">{p.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
        {data.collections.length ? (
          <Section title="Collections" count={data.collections.length}>
            <ul className="divide-y divide-rule">
              {data.collections.map((c) => (
                <li key={c.id} className="py-3">
                  <p className="font-serif text-base md:text-lg text-ink">{c.title}</p>
                  {c.subtitle ? <p className="text-sm font-serif italic text-ink-soft">{c.subtitle}</p> : null}
                </li>
              ))}
            </ul>
          </Section>
        ) : null}
      </div>
    </SiteShell>
  );
}

function Section({ title, count, children }: { title: string; count: number; children: React.ReactNode }) {
  return (
    <section>
      <div className="flex items-baseline justify-between border-b border-rule pb-3 mb-3">
        <h2 className="font-serif text-2xl text-ink">{title}</h2>
        <p className="eyebrow">{count} entries</p>
      </div>
      {children}
    </section>
  );
}
