import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { useSuspenseQuery, queryOptions } from "@tanstack/react-query";
import { SiteShell } from "@/components/site/site-shell";
import { getFeaturedHome } from "@/lib/queries.functions";

const homeQuery = queryOptions({
  queryKey: ["home"],
  queryFn: () => getFeaturedHome(),
});

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Praful Rao — A Lifetime of Seeing" },
      {
        name: "description",
        content:
          "The digital archive of Praful Rao. Photographs, essays, photo essays, and projects from fifty years in the Eastern Himalayas.",
      },
      { property: "og:title", content: "Praful Rao — A Lifetime of Seeing" },
      {
        property: "og:description",
        content:
          "Photographs, essays, and field notes from Kalimpong, in the Eastern Himalayas.",
      },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(homeQuery),
  errorComponent: ({ error }) => (
    <div className="p-10 text-ink-soft">Could not load the archive: {error.message}</div>
  ),
  notFoundComponent: () => <div className="p-10">Not found.</div>,
  component: Index,
});

function Index() {
  const { data } = useSuspenseQuery(homeQuery);
  const hero = data.photographs[0];
  const restPhotos = data.photographs.slice(1, 7);
  return (
    <SiteShell>
      {/* Masthead — front page of an archive */}
      <section className="border-b border-rule">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 pt-12 pb-6">
          <div className="flex items-baseline justify-between flex-wrap gap-4">
            <p className="eyebrow">The Praful Rao Archive · Kalimpong</p>
            <p className="eyebrow">Volume I · 1968 — Present</p>
          </div>
        </div>
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 pb-16">
          <h1 className="font-serif text-[clamp(2.75rem,7vw,6rem)] leading-[0.95] tracking-tight text-ink max-w-5xl">
            A lifetime of seeing the<br />
            <em className="italic font-normal">Eastern Himalayas</em>.
          </h1>
          <div className="mt-12 grid gap-10 md:grid-cols-12">
            <div className="md:col-span-7 md:col-start-6">
              <p className="font-serif text-xl md:text-2xl leading-relaxed text-ink">
                Praful Rao has photographed and written from the hills above Kalimpong since 1968 — the mountain communities, the long environmental change, the small daily disasters and the small daily reprieves. This is not a portfolio. It is the archive itself.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Lead plate */}
      {hero ? (
        <section className="border-b border-rule">
          <Link to="/photography/$id" params={{ id: hero.id }} className="block group">
            <figure className="mx-auto max-w-[1400px] px-6 md:px-10 py-10 md:py-16">
              <div className="overflow-hidden bg-ink/5">
                <img
                  src={hero.image_url}
                  alt={hero.title}
                  width={1920}
                  height={1280}
                  className="w-full h-auto transition-transform duration-700 group-hover:scale-[1.01]"
                />
              </div>
              <figcaption className="mt-6 flex flex-wrap items-baseline justify-between gap-3">
                <div>
                  <p className="eyebrow">Plate I — Featured photograph</p>
                  <p className="mt-2 font-serif text-2xl text-ink">
                    {hero.title}
                    {hero.year ? <span className="text-ink-soft">, {hero.year}</span> : null}
                  </p>
                </div>
                <p className="text-sm text-ink-soft italic font-serif max-w-md md:text-right">
                  {hero.caption}
                </p>
              </figcaption>
            </figure>
          </Link>
        </section>
      ) : null}

      {/* From the photographs */}
      <section className="border-b border-rule">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 py-16">
          <div className="flex items-baseline justify-between border-b border-rule pb-4 mb-10">
            <p className="eyebrow">From the Photographs</p>
            <Link to="/photography" className="eyebrow hover:text-ink">All photographs →</Link>
          </div>
          <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {restPhotos.map((p, i) => (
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
                  <p className="eyebrow">Plate {i + 2}</p>
                  <p className="mt-1.5 font-serif text-lg text-ink leading-snug">
                    {p.title}{p.year ? <span className="text-ink-soft">, {p.year}</span> : null}
                  </p>
                  {p.location ? (
                    <p className="mt-0.5 text-sm text-ink-soft italic font-serif">{p.location}</p>
                  ) : null}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Photo essays + projects two-column */}
      <section className="border-b border-rule">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 py-16 grid gap-16 md:grid-cols-2">
          <div>
            <div className="flex items-baseline justify-between border-b border-rule pb-4 mb-8">
              <p className="eyebrow">Photo Essays</p>
              <Link to="/photo-essays" className="eyebrow hover:text-ink">All →</Link>
            </div>
            <div className="space-y-10">
              {data.photoEssays.map((pe) => (
                <Link key={pe.id} to="/photo-essays/$slug" params={{ slug: pe.slug }} className="group block">
                  {pe.cover_image_url ? (
                    <img src={pe.cover_image_url} alt={pe.title} loading="lazy" className="w-full aspect-[3/2] object-cover bg-ink/5" />
                  ) : null}
                  <p className="mt-4 eyebrow">{pe.year} · {pe.location}</p>
                  <h3 className="mt-2 font-serif text-2xl text-ink group-hover:underline underline-offset-4 decoration-rule">{pe.title}</h3>
                  {pe.subtitle ? <p className="mt-1 font-serif italic text-ink-soft">{pe.subtitle}</p> : null}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <div className="flex items-baseline justify-between border-b border-rule pb-4 mb-8">
              <p className="eyebrow">Projects</p>
              <Link to="/projects" className="eyebrow hover:text-ink">All →</Link>
            </div>
            <div className="space-y-10">
              {data.projects.map((p) => (
                <Link key={p.id} to="/projects/$slug" params={{ slug: p.slug }} className="group block border-t border-rule pt-6">
                  <p className="eyebrow">{p.year_start}{p.year_end ? `–${p.year_end}` : " — present"}</p>
                  <h3 className="mt-2 font-serif text-2xl text-ink group-hover:underline underline-offset-4 decoration-rule">{p.title}</h3>
                  {p.subtitle ? <p className="mt-1 font-serif italic text-ink-soft">{p.subtitle}</p> : null}
                  {p.description ? <p className="mt-3 text-sm text-ink leading-relaxed">{p.description}</p> : null}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Closing — about excerpt */}
      {data.about ? (
        <section>
          <div className="mx-auto max-w-3xl px-6 md:px-10 py-24 text-center">
            <p className="eyebrow">A note from the archivist</p>
            <p className="mt-8 font-serif text-2xl md:text-3xl leading-relaxed italic text-ink">
              "It is not a portfolio. A portfolio is an argument. An archive is a confession."
            </p>
            <Link to="/about" className="mt-10 inline-block eyebrow hover:text-ink">
              About Praful Rao →
            </Link>
          </div>
        </section>
      ) : null}
    </SiteShell>
  );
}
