import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery, queryOptions } from "@tanstack/react-query";
import { SiteShell, PageHeader } from "@/components/site/site-shell";
import { getAbout } from "@/lib/queries.functions";
import seedElder from "@/assets/seed-elder.jpg";

const aboutQuery = queryOptions({
  queryKey: ["about"],
  queryFn: () => getAbout(),
});

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Praful Rao Archive" },
      { name: "description", content: "About Praful Rao — photographer, writer, and observer of the Eastern Himalayas, based in Kalimpong." },
      { property: "og:title", content: "About — Praful Rao Archive" },
      { property: "og:description", content: "About Praful Rao — photographer, writer, and observer based in Kalimpong." },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(aboutQuery),
  errorComponent: ({ error }) => <div className="p-10">{error.message}</div>,
  notFoundComponent: () => <div className="p-10">Not found.</div>,
  component: AboutPage,
});

function AboutPage() {
  const { data } = useSuspenseQuery(aboutQuery);
  const paragraphs = (data?.body ?? "").split(/\n\n+/);
  return (
    <SiteShell>
      <PageHeader
        eyebrow="About"
        title="An archivist of the Eastern Himalayas."
        description="Praful Rao has photographed and written from Kalimpong since 1968 — a self-taught practitioner of slow looking."
      />
      <article className="mx-auto max-w-[1400px] px-6 md:px-10 py-16 grid gap-16 md:grid-cols-12">
        <figure className="md:col-span-5">
          <img src={seedElder} alt="From the Lepcha Portrait Project" loading="lazy" className="w-full bg-ink/5" />
          <figcaption className="mt-3 text-sm text-ink-soft italic font-serif">
            From <em>The Lepcha Portrait Project</em>, 2008.
          </figcaption>
        </figure>
        <div className="md:col-span-7 prose-archive">
          {paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <div className="mt-12 border-t border-rule pt-8 grid grid-cols-2 gap-6 text-sm">
            <div>
              <p className="eyebrow">Based</p>
              <p className="mt-2 font-serif text-lg">Kalimpong, West Bengal</p>
            </div>
            <div>
              <p className="eyebrow">Working since</p>
              <p className="mt-2 font-serif text-lg">1968</p>
            </div>
            <div>
              <p className="eyebrow">Founder</p>
              <p className="mt-2 font-serif text-lg">Save the Hills</p>
            </div>
            <div>
              <p className="eyebrow">Primary subjects</p>
              <p className="mt-2 font-serif text-lg">Landscape, community, environmental change</p>
            </div>
          </div>
        </div>
      </article>
    </SiteShell>
  );
}
