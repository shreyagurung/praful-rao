import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery, queryOptions } from "@tanstack/react-query";
import { SiteShell, PageHeader } from "@/components/site/site-shell";
import { listProjects } from "@/lib/queries.functions";

const q = queryOptions({ queryKey: ["projects"], queryFn: () => listProjects() });

export const Route = createFileRoute("/projects/")({
  head: () => ({
    meta: [
      { title: "Projects — Praful Rao Archive" },
      { name: "description", content: "Long-running projects by Praful Rao — Save the Hills, The Lepcha Portrait Project, and other multi-year documentary work." },
      { property: "og:title", content: "Projects — Praful Rao Archive" },
      { property: "og:description", content: "Long-running documentary projects from the Eastern Himalayas." },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(q),
  errorComponent: ({ error }) => <div className="p-10">{error.message}</div>,
  notFoundComponent: () => <div className="p-10">Not found.</div>,
  component: ProjectsPage,
});

function ProjectsPage() {
  const { data } = useSuspenseQuery(q);
  return (
    <SiteShell>
      <PageHeader eyebrow="Long-running work" title="Projects" description="Bodies of work that span years and have not finished." />
      <section className="mx-auto max-w-[1400px] px-6 md:px-10 py-12">
        <div className="divide-y divide-rule border-y border-rule">
          {data.map((p) => (
            <Link key={p.id} to="/projects/$slug" params={{ slug: p.slug }} className="group grid gap-8 md:grid-cols-12 py-10 items-start">
              <div className="md:col-span-4">
                {p.cover_image_url ? (
                  <img src={p.cover_image_url} alt={p.title} loading="lazy" className="w-full aspect-[4/3] object-cover bg-ink/5" />
                ) : null}
              </div>
              <div className="md:col-span-7 md:col-start-6">
                <p className="eyebrow">
                  {p.year_start}{p.year_end ? `–${p.year_end}` : " — present"} · {p.status ?? ""}
                </p>
                <h2 className="mt-3 font-serif text-3xl md:text-4xl text-ink leading-tight group-hover:underline underline-offset-4 decoration-rule">{p.title}</h2>
                {p.subtitle ? <p className="mt-2 font-serif italic text-ink-soft">{p.subtitle}</p> : null}
                {p.description ? <p className="mt-4 font-serif text-lg leading-relaxed text-ink">{p.description}</p> : null}
                <p className="mt-6 eyebrow">Read more →</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}