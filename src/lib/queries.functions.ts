import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";

function getPublicClient() {
  return createClient<Database>(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_PUBLISHABLE_KEY!,
    { auth: { storage: undefined, persistSession: false, autoRefreshToken: false } },
  );
}

export const getFeaturedHome = createServerFn({ method: "GET" }).handler(async () => {
  const s = getPublicClient();
  const [photos, photoEssays, projects, about] = await Promise.all([
    s.from("photographs").select("*").eq("featured", true).order("position").limit(8),
    s.from("photo_essays").select("*").eq("featured", true).order("year", { ascending: false }).limit(3),
    s.from("projects").select("*").eq("featured", true).order("year_start", { ascending: false }).limit(3),
    s.from("site_pages").select("*").eq("slug", "about").maybeSingle(),
  ]);
  return {
    photographs: photos.data ?? [],
    photoEssays: photoEssays.data ?? [],
    projects: projects.data ?? [],
    about: about.data ?? null,
  };
});

export const listPhotographs = createServerFn({ method: "GET" }).handler(async () => {
  const s = getPublicClient();
  const [photos, cats] = await Promise.all([
    s.from("photographs").select("*").eq("published", true).order("year", { ascending: false }),
    s.from("categories").select("*").order("position"),
  ]);
  return { photographs: photos.data ?? [], categories: cats.data ?? [] };
});

export const getPhotograph = createServerFn({ method: "GET" })
  .inputValidator((d: { id: string }) => d)
  .handler(async ({ data }) => {
    const s = getPublicClient();
    const { data: photo } = await s.from("photographs").select("*").eq("id", data.id).maybeSingle();
    if (!photo) return null;
    const { data: cat } = photo.category_id
      ? await s.from("categories").select("*").eq("id", photo.category_id).maybeSingle()
      : { data: null };
    return { photo, category: cat };
  });

export const listEssays = createServerFn({ method: "GET" }).handler(async () => {
  const s = getPublicClient();
  const { data } = await s.from("essays").select("*").eq("published", true).order("published_at", { ascending: false });
  return data ?? [];
});

export const getEssay = createServerFn({ method: "GET" })
  .inputValidator((d: { slug: string }) => d)
  .handler(async ({ data }) => {
    const s = getPublicClient();
    const { data: essay } = await s.from("essays").select("*").eq("slug", data.slug).maybeSingle();
    return essay;
  });

export const listPhotoEssays = createServerFn({ method: "GET" }).handler(async () => {
  const s = getPublicClient();
  const { data } = await s.from("photo_essays").select("*").eq("published", true).order("year", { ascending: false });
  return data ?? [];
});

export const getPhotoEssay = createServerFn({ method: "GET" })
  .inputValidator((d: { slug: string }) => d)
  .handler(async ({ data }) => {
    const s = getPublicClient();
    const { data: essay } = await s.from("photo_essays").select("*").eq("slug", data.slug).maybeSingle();
    if (!essay) return null;
    const { data: plates } = await s.from("photo_essay_plates").select("*").eq("photo_essay_id", essay.id).order("position");
    return { essay, plates: plates ?? [] };
  });

export const listProjects = createServerFn({ method: "GET" }).handler(async () => {
  const s = getPublicClient();
  const { data } = await s.from("projects").select("*").eq("published", true).order("year_start", { ascending: false });
  return data ?? [];
});

export const getProject = createServerFn({ method: "GET" })
  .inputValidator((d: { slug: string }) => d)
  .handler(async ({ data }) => {
    const s = getPublicClient();
    const { data: p } = await s.from("projects").select("*").eq("slug", data.slug).maybeSingle();
    return p;
  });

export const listArchive = createServerFn({ method: "GET" }).handler(async () => {
  const s = getPublicClient();
  const [photos, peEssays, projects, collections] = await Promise.all([
    s.from("photographs").select("id,title,year,location,image_url,tags").eq("published", true).order("year", { ascending: false }),
    s.from("photo_essays").select("id,slug,title,year,tags").eq("published", true).order("year", { ascending: false }),
    s.from("projects").select("id,slug,title,year_start,year_end,tags").eq("published", true).order("year_start", { ascending: false }),
    s.from("collections").select("*").eq("published", true),
  ]);
  return {
    photographs: photos.data ?? [],
    photoEssays: peEssays.data ?? [],
    projects: projects.data ?? [],
    collections: collections.data ?? [],
  };
});

export const getTimeline = createServerFn({ method: "GET" }).handler(async () => {
  const s = getPublicClient();
  const { data } = await s.from("timeline_entries").select("*").eq("published", true).order("year").order("month", { nullsFirst: true });
  return data ?? [];
});

export const getAbout = createServerFn({ method: "GET" }).handler(async () => {
  const s = getPublicClient();
  const { data } = await s.from("site_pages").select("*").eq("slug", "about").maybeSingle();
  return data;
});

export const searchArchive = createServerFn({ method: "GET" })
  .inputValidator((d: { q: string }) => d)
  .handler(async ({ data }) => {
    const s = getPublicClient();
    const q = data.q.trim();
    if (!q) return { photographs: [], photoEssays: [], projects: [] };
    const like = `%${q}%`;
    const [photos, peEssays, projects] = await Promise.all([
      s.from("photographs").select("id,title,year,image_url,location").or(`title.ilike.${like},caption.ilike.${like},description.ilike.${like},location.ilike.${like}`).eq("published", true).limit(30),
      s.from("photo_essays").select("id,slug,title,year,intro").or(`title.ilike.${like},intro.ilike.${like},body.ilike.${like}`).eq("published", true).limit(30),
      s.from("projects").select("id,slug,title,year_start,description").or(`title.ilike.${like},description.ilike.${like},body.ilike.${like}`).eq("published", true).limit(30),
    ]);
    return {
      photographs: photos.data ?? [],
      photoEssays: peEssays.data ?? [],
      projects: projects.data ?? [],
    };
  });
