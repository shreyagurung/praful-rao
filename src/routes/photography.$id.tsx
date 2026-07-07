import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useSuspenseQuery, queryOptions } from "@tanstack/react-query";
import { SiteShell } from "@/components/site/site-shell";
import { getPhotograph } from "@/lib/queries.functions";

const photoQuery = (id: string) =>
  queryOptions({
    queryKey: ["photograph", id],
    queryFn: () => getPhotograph({ data: { id } }),
  });

export const Route = createFileRoute("/photography/$id")({
  loader: async ({ context, params }) => {
    const data = await context.queryClient.ensureQueryData(photoQuery(params.id));
    if (!data) throw notFound();
    return data;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.photo.title} — Praful Rao` },
          { name: "description", content: loaderData.photo.caption ?? loaderData.photo.title },
          { property: "og:title", content: loaderData.photo.title },
          { property: "og:image", content: loaderData.photo.image_url },
        ]
      : [],
  }),
  errorComponent: ({ error }) => <div className="p-10">{error.message}</div>,
  notFoundComponent: () => (
    <SiteShell>
      <div className="mx-auto max-w-2xl px-6 py-32 text-center">
        <p className="eyebrow">404</p>
        <h1 className="mt-4 font-serif text-4xl">Photograph not found in the archive.</h1>
        <Link to="/photography" className="mt-8 inline-block eyebrow hover:text-ink">Return to photography →</Link>
      </div>
    </SiteShell>
  ),
  component: PhotographDetail,
});

function PhotographDetail() {
  const { id } = Route.useParams();
  const { data } = useSuspenseQuery(photoQuery(id));
  if (!data) return null;
  const { photo, category } = data;
  return (
    <SiteShell>
      <article className="border-b border-rule">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 pt-10 pb-6">
          <Link to="/photography" className="eyebrow hover:text-ink">← Photography</Link>
        </div>
        <figure className="mx-auto max-w-[1400px] px-6 md:px-10 pb-10">
          <div className="bg-ink/5">
            <img src={photo.image_url} alt={photo.title} className="w-full h-auto" />
          </div>
        </figure>
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 pb-20 grid gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="eyebrow">{category?.name ?? "Photograph"}</p>
            <h1 className="mt-4 font-serif text-4xl md:text-6xl text-ink leading-[1.05]">{photo.title}</h1>
            {photo.caption ? (
              <p className="mt-6 font-serif italic text-xl text-ink-soft">{photo.caption}</p>
            ) : null}
            {photo.description ? (
              <div className="mt-8 prose-archive max-w-prose">
                {photo.description.split(/\n\n+/).map((p, i) => <p key={i}>{p}</p>)}
              </div>
            ) : null}
          </div>
          <aside className="md:col-span-4 md:col-start-9 space-y-6 text-sm">
            <Meta label="Year">{photo.year ?? "—"}</Meta>
            <Meta label="Location">{photo.location ?? "—"}</Meta>
            <Meta label="Medium">{photo.medium ?? "—"}</Meta>
            {photo.tags?.length ? (
              <Meta label="Tags">
                <span className="font-serif italic">{photo.tags.join(", ")}</span>
              </Meta>
            ) : null}
          </aside>
        </div>
      </article>
    </SiteShell>
  );
}

function Meta({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-rule pt-3">
      <p className="eyebrow">{label}</p>
      <p className="mt-1.5 font-serif text-lg text-ink">{children}</p>
    </div>
  );
}