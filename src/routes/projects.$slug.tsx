import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useSuspenseQuery, queryOptions } from "@tanstack/react-query";
import { SiteShell } from "@/components/site/site-shell";
import { getProject } from "@/lib/queries.functions";

const q = (slug: string) =>
  queryOptions({ queryKey: ["project", slug], queryFn: () => getProject({ data: { slug } }) });

export const Route = createFileRoute("/projects/$slug")({
  loader: async ({ context, params }) => {
    const data = await context.queryClient.ensureQueryData(q(params.slug));
    if (!data) throw notFound();
    return data;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.title} — Praful Rao` },
          { name: "description", content: loaderData.description ?? loaderData.title },
          { property: "og:title", content: loaderData.title },
          ...(loaderData.cover_image_url ? [{ property: "og:image", content: loaderData.cover_image_url }] : []),
        ]
      : [],
  }),
  errorComponent: ({ error }) => <div className="p-10">{error.message}</div>,
  notFoundComponent: () => (
    <SiteShell>
      <div className="mx-auto max-w-2xl px-6 py-32 text-center">
        <p className="eyebrow">404</p>
        <h1 className="mt-4 font-serif text-4xl">Project not found.</h1>
        <Link to="/projects" className="mt-8 inline-block eyebrow hover:text-ink">Return →</Link>
      </div>
    </SiteShell>
  ),
  component: ProjectDetail,
});

function ProjectDetail() {
  const { slug } = Route.useParams();
  const { data: p } = useSuspenseQuery(q(slug));
  if (!p) return null;
  return (
    <SiteShell>
      <article>
        <header className="border-b border-rule">
          <div className="mx-auto max-w-[1400px] px-6 md:px-10 pt-10 pb-3">
            <Link to="/projects" className="eyebrow hover:text-ink">← Projects</Link>
          </div>
          <div className="mx-auto max-w-[1400px] px-6 md:px-10 pb-16 pt-6">
            <p className="eyebrow">Project · {p.year_start}{p.year_end ? `–${p.year_end}` : " — present"} · {p.status}</p>
            <h1 className="mt-6 font-serif text-5xl md:text-7xl text-ink leading-[0.98] max-w-4xl">{p.title}</h1>
            {p.subtitle ? <p className="mt-6 font-serif italic text-xl text-ink-soft max-w-3xl">{p.subtitle}</p> : null}
          </div>
        </header>
        {p.cover_image_url ? (
          <figure className="mx-auto max-w-[1400px] px-6 md:px-10 py-12">
            <img src={p.cover_image_url} alt={p.title} className="w-full bg-ink/5" />
          </figure>
        ) : null}
        <div className="mx-auto max-w-2xl px-6 md:px-10 py-12 prose-archive">
          {(p.body ?? p.description ?? "").split(/\n\n+/).map((para, i) => <p key={i}>{para}</p>)}
        </div>
      </article>
    </SiteShell>
  );
}