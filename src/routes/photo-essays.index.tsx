import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery, queryOptions } from "@tanstack/react-query";
import { SiteShell, PageHeader } from "@/components/site/site-shell";
import { listPhotoEssays } from "@/lib/queries.functions";

const q = queryOptions({ queryKey: ["photo-essays"], queryFn: () => listPhotoEssays() });

export const Route = createFileRoute("/photo-essays/")({
  head: () => ({
    meta: [
      { title: "Photo Essays — Praful Rao Archive" },
      { name: "description", content: "Long-form photographic essays from Kalimpong and the Eastern Himalayas — sequenced records of place, season, and community." },
      { property: "og:title", content: "Photo Essays — Praful Rao Archive" },
      { property: "og:description", content: "Long-form photographic essays from the Eastern Himalayas." },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(q),
  errorComponent: ({ error }) => <div className="p-10">{error.message}</div>,
  notFoundComponent: () => <div className="p-10">Not found.</div>,
  component: PhotoEssaysPage,
});

function PhotoEssaysPage() {
  const { data } = useSuspenseQuery(q);
  return (
    <SiteShell>
      <PageHeader
        eyebrow={`${data.length} sequences`}
        title="Photo Essays"
        description="Sequenced bodies of work — photographs that belong together rather than apart."
      />
      <section className="mx-auto max-w-[1400px] px-6 md:px-10 py-12">
        <div className="space-y-20">
          {data.map((pe, i) => (
            <Link
              key={pe.id}
              to="/photo-essays/$slug"
              params={{ slug: pe.slug }}
              className={"group grid gap-10 md:grid-cols-12 items-start " + (i % 2 ? "md:[&>figure]:order-2" : "")}
            >
              <figure className="md:col-span-7 bg-ink/5">
                {pe.cover_image_url ? (
                  <img src={pe.cover_image_url} alt={pe.title} loading="lazy" className="w-full aspect-[3/2] object-cover transition-transform duration-700 group-hover:scale-[1.01]" />
                ) : null}
              </figure>
              <div className="md:col-span-5 md:pt-8">
                <p className="eyebrow">{pe.year} · {pe.location}</p>
                <h2 className="mt-3 font-serif text-3xl md:text-4xl text-ink leading-tight group-hover:underline underline-offset-4 decoration-rule">
                  {pe.title}
                </h2>
                {pe.subtitle ? <p className="mt-2 font-serif italic text-ink-soft text-lg">{pe.subtitle}</p> : null}
                {pe.intro ? <p className="mt-5 font-serif text-lg leading-relaxed text-ink">{pe.intro}</p> : null}
                <p className="mt-6 eyebrow">View sequence →</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}