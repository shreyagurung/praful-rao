import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useSuspenseQuery, queryOptions } from "@tanstack/react-query";
import { SiteShell } from "@/components/site/site-shell";
import { getPhotoEssay } from "@/lib/queries.functions";

const q = (slug: string) =>
  queryOptions({ queryKey: ["photo-essay", slug], queryFn: () => getPhotoEssay({ data: { slug } }) });

export const Route = createFileRoute("/photo-essays/$slug")({
  loader: async ({ context, params }) => {
    const data = await context.queryClient.ensureQueryData(q(params.slug));
    if (!data) throw notFound();
    return data;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.essay.title} — Praful Rao` },
          { name: "description", content: loaderData.essay.intro ?? loaderData.essay.title },
          { property: "og:title", content: loaderData.essay.title },
          ...(loaderData.essay.cover_image_url ? [{ property: "og:image", content: loaderData.essay.cover_image_url }] : []),
        ]
      : [],
  }),
  errorComponent: ({ error }) => <div className="p-10">{error.message}</div>,
  notFoundComponent: () => (
    <SiteShell>
      <div className="mx-auto max-w-2xl px-6 py-32 text-center">
        <p className="eyebrow">404</p>
        <h1 className="mt-4 font-serif text-4xl">Photo essay not found.</h1>
        <Link to="/photo-essays" className="mt-8 inline-block eyebrow hover:text-ink">Return →</Link>
      </div>
    </SiteShell>
  ),
  component: PhotoEssayDetail,
});

function PhotoEssayDetail() {
  const { slug } = Route.useParams();
  const { data } = useSuspenseQuery(q(slug));
  if (!data) return null;
  const { essay, plates } = data;
  return (
    <SiteShell>
      <article>
        <header className="border-b border-rule">
          <div className="mx-auto max-w-[1400px] px-6 md:px-10 pt-10 pb-3">
            <Link to="/photo-essays" className="eyebrow hover:text-ink">← Photo Essays</Link>
          </div>
          <div className="mx-auto max-w-[1400px] px-6 md:px-10 pb-16 pt-6">
            <p className="eyebrow">Photo Essay · {essay.year} · {essay.location}</p>
            <h1 className="mt-6 font-serif text-5xl md:text-7xl text-ink leading-[0.98] max-w-4xl">{essay.title}</h1>
            {essay.subtitle ? <p className="mt-6 font-serif italic text-xl md:text-2xl text-ink-soft max-w-3xl">{essay.subtitle}</p> : null}
            {essay.intro ? (
              <p className="mt-10 max-w-2xl font-serif text-lg leading-relaxed text-ink">{essay.intro}</p>
            ) : null}
          </div>
        </header>

        <section className="mx-auto max-w-[1400px] px-6 md:px-10 py-16 space-y-20">
          {plates.map((plate, i) => (
            <figure key={plate.id} className={i % 2 === 0 ? "" : "md:ml-[10%]"}>
              <div className="bg-ink/5">
                <img src={plate.image_url} alt={plate.caption ?? ""} loading="lazy" className="w-full h-auto" />
              </div>
              <figcaption className="mt-4 flex items-baseline justify-between gap-6 max-w-3xl">
                <p className="eyebrow shrink-0">Plate {String(i + 1).padStart(2, "0")}</p>
                {plate.caption ? <p className="font-serif italic text-ink-soft text-right">{plate.caption}</p> : null}
              </figcaption>
            </figure>
          ))}
        </section>

        {essay.body ? (
          <section className="border-t border-rule">
            <div className="mx-auto max-w-2xl px-6 md:px-10 py-20 prose-archive">
              {essay.body.split(/\n\n+/).map((p, i) => <p key={i}>{p}</p>)}
            </div>
          </section>
        ) : null}
      </article>
    </SiteShell>
  );
}