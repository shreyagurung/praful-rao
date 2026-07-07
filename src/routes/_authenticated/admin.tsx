import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { SiteShell, PageHeader } from "@/components/site/site-shell";

type TableName =
  | "photographs"
  | "essays"
  | "photo_essays"
  | "projects"
  | "collections"
  | "timeline_entries"
  | "categories"
  | "tags"
  | "site_pages";

const TABLES: { key: TableName; label: string }[] = [
  { key: "photographs", label: "Photographs" },
  { key: "essays", label: "Essays" },
  { key: "photo_essays", label: "Photo Essays" },
  { key: "projects", label: "Projects" },
  { key: "collections", label: "Collections" },
  { key: "timeline_entries", label: "Timeline" },
  { key: "categories", label: "Categories" },
  { key: "tags", label: "Tags" },
  { key: "site_pages", label: "Site Pages" },
];

export const Route = createFileRoute("/_authenticated/admin")({
  component: AdminPage,
});

function AdminPage() {
  const nav = useNavigate();
  const [active, setActive] = useState<TableName>("photographs");
  const [rows, setRows] = useState<any[]>([]);
  const [editing, setEditing] = useState<any | null>(null);
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [userEmail, setUserEmail] = useState<string>("");

  useEffect(() => {
    (async () => {
      const { data: u } = await supabase.auth.getUser();
      setUserEmail(u.user?.email ?? "");
      if (!u.user) return;
      const { data } = await supabase.from("user_roles").select("*").eq("user_id", u.user.id).eq("role", "admin").maybeSingle();
      setIsAdmin(!!data);
    })();
  }, []);

  useEffect(() => {
    if (!isAdmin) return;
    (async () => {
      const { data } = await supabase.from(active).select("*").limit(200);
      setRows(data ?? []);
    })();
  }, [active, isAdmin]);

  async function signOut() {
    await supabase.auth.signOut();
    nav({ to: "/" });
  }

  if (isAdmin === null) {
    return <SiteShell><div className="p-10 eyebrow">Loading…</div></SiteShell>;
  }
  if (!isAdmin) {
    return (
      <SiteShell>
        <PageHeader eyebrow="Access" title="Editor role required" description="Signed in as a reader. An administrator must grant the editor role from the database to enable publishing." />
        <div className="mx-auto max-w-2xl px-6 py-12">
          <p className="font-serif text-lg">Signed in as <em>{userEmail}</em>.</p>
          <p className="mt-4 text-sm text-ink-soft">To grant yourself admin access on first setup, run this once in the database:</p>
          <pre className="mt-3 bg-paper-deep p-4 text-xs overflow-x-auto border border-rule font-mono">{`insert into public.user_roles (user_id, role)\nselect id, 'admin' from auth.users where email = '${userEmail || "you@example.com"}';`}</pre>
          <button onClick={signOut} className="mt-8 eyebrow hover:text-ink">Sign out →</button>
        </div>
      </SiteShell>
    );
  }

  return (
    <SiteShell>
      <div className="border-b border-rule">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 py-10 flex flex-wrap items-baseline justify-between gap-4">
          <div>
            <p className="eyebrow">Editor — {userEmail}</p>
            <h1 className="mt-3 font-serif text-4xl text-ink">Archive CMS</h1>
          </div>
          <div className="flex items-center gap-6">
            <Link to="/" className="eyebrow hover:text-ink">View site →</Link>
            <button onClick={signOut} className="eyebrow hover:text-ink">Sign out</button>
          </div>
        </div>
        <nav className="mx-auto max-w-[1400px] px-6 md:px-10 pb-4 flex flex-wrap gap-x-6 gap-y-2">
          {TABLES.map((t) => (
            <button
              key={t.key}
              onClick={() => { setActive(t.key); setEditing(null); }}
              className={"eyebrow transition-colors " + (active === t.key ? "text-ink underline underline-offset-4 decoration-ink" : "hover:text-ink")}
            >
              {t.label}
            </button>
          ))}
        </nav>
      </div>

      <div className="mx-auto max-w-[1400px] px-6 md:px-10 py-10 grid gap-10 lg:grid-cols-[1fr_minmax(0,460px)]">
        <div>
          <div className="flex items-baseline justify-between mb-4">
            <h2 className="font-serif text-2xl">{TABLES.find(t => t.key === active)?.label} <span className="text-ink-soft">({rows.length})</span></h2>
            <button onClick={() => setEditing({})} className="eyebrow hover:text-ink">+ New entry</button>
          </div>
          <ul className="divide-y divide-rule border-y border-rule">
            {rows.map((row) => (
              <li key={row.id ?? row.slug} className="py-3 flex items-baseline gap-4">
                <span className="eyebrow tabular-nums shrink-0 w-16">{row.year ?? row.year_start ?? ""}</span>
                <button onClick={() => setEditing(row)} className="font-serif text-lg text-left flex-1 hover:underline">
                  {row.title ?? row.name ?? row.slug}
                </button>
                <span className="text-xs eyebrow">{row.published === false ? "Draft" : ""}</span>
              </li>
            ))}
            {rows.length === 0 ? <li className="py-8 text-center font-serif italic text-ink-soft">No entries yet.</li> : null}
          </ul>
        </div>

        {editing !== null ? (
          <Editor
            table={active}
            initial={editing}
            onCancel={() => setEditing(null)}
            onSaved={async () => {
              const { data } = await supabase.from(active).select("*").limit(200);
              setRows(data ?? []);
              setEditing(null);
            }}
          />
        ) : (
          <aside className="border border-rule p-6 bg-paper-deep/30">
            <p className="eyebrow">Tip</p>
            <p className="mt-2 font-serif">Select an entry on the left to edit it, or create a new one. Upload images to the storage bucket below — the resulting URL goes in the <em>image_url</em> field.</p>
            <Uploader />
          </aside>
        )}
      </div>
    </SiteShell>
  );
}

function Editor({ table, initial, onCancel, onSaved }: { table: TableName; initial: any; onCancel: () => void; onSaved: () => void }) {
  const [form, setForm] = useState<any>(initial);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const isNew = !form.id;
  const fields = Object.keys(initial.id ? initial : sampleShape(table));

  async function save() {
    setBusy(true); setErr(null);
    try {
      const payload: any = { ...form };
      if (typeof payload.tags === "string") payload.tags = payload.tags.split(",").map((s: string) => s.trim()).filter(Boolean);
      delete payload.created_at; delete payload.updated_at;
      const op = isNew
        ? (supabase.from(table) as any).insert(payload).select().single()
        : (supabase.from(table) as any).update(payload).eq(table === "site_pages" ? "slug" : "id", form.id ?? form.slug).select().single();
      const { error } = await op;
      if (error) throw error;
      onSaved();
    } catch (e) { setErr((e as Error).message); } finally { setBusy(false); }
  }

  async function del() {
    if (!confirm("Delete this entry?")) return;
    setBusy(true);
    await (supabase.from(table) as any).delete().eq(table === "site_pages" ? "slug" : "id", form.id ?? form.slug);
    setBusy(false); onSaved();
  }

  return (
    <aside className="border border-rule p-6 bg-paper">
      <div className="flex items-baseline justify-between mb-4">
        <p className="eyebrow">{isNew ? "New" : "Edit"} · {table}</p>
        <button onClick={onCancel} className="eyebrow hover:text-ink">Close ×</button>
      </div>
      <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-2">
        {fields.filter(f => !["id","created_at","updated_at"].includes(f)).map((f) => {
          const val = form[f] ?? "";
          const isLong = ["body","description","intro","excerpt","caption"].includes(f);
          const isBool = typeof val === "boolean" || ["published","featured"].includes(f);
          const isArray = Array.isArray(val) || f === "tags";
          return (
            <div key={f}>
              <label className="eyebrow block mb-1">{f}</label>
              {isBool ? (
                <input type="checkbox" checked={!!form[f]} onChange={(e) => setForm({ ...form, [f]: e.target.checked })} />
              ) : isLong ? (
                <textarea value={val} onChange={(e) => setForm({ ...form, [f]: e.target.value })} rows={6} className="w-full border border-rule bg-paper p-2 font-serif text-sm" />
              ) : isArray ? (
                <input value={Array.isArray(val) ? val.join(", ") : val} onChange={(e) => setForm({ ...form, [f]: e.target.value })} className="w-full border border-rule bg-paper p-2 text-sm" placeholder="comma, separated" />
              ) : (
                <input value={val ?? ""} onChange={(e) => setForm({ ...form, [f]: e.target.value })} className="w-full border border-rule bg-paper p-2 text-sm" />
              )}
            </div>
          );
        })}
      </div>
      {err ? <p className="mt-3 text-sm text-destructive">{err}</p> : null}
      <div className="mt-6 flex gap-3">
        <button disabled={busy} onClick={save} className="bg-ink text-paper px-4 py-2 eyebrow !text-paper disabled:opacity-50">{busy ? "…" : "Save"}</button>
        {!isNew ? <button disabled={busy} onClick={del} className="border border-rule px-4 py-2 eyebrow text-destructive">Delete</button> : null}
      </div>
    </aside>
  );
}

function Uploader() {
  const [url, setUrl] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]; if (!file) return;
    setBusy(true);
    const path = `${Date.now()}-${file.name.replace(/[^a-z0-9.\-_]/gi, "_")}`;
    const { error } = await supabase.storage.from("archive").upload(path, file, { upsert: false });
    if (!error) {
      const { data } = supabase.storage.from("archive").getPublicUrl(path);
      setUrl(data.publicUrl);
    }
    setBusy(false);
  }
  return (
    <div className="mt-6 border-t border-rule pt-4">
      <p className="eyebrow mb-2">Upload image</p>
      <input type="file" accept="image/*" onChange={onFile} disabled={busy} className="text-sm" />
      {url ? (
        <div className="mt-3">
          <p className="text-xs text-ink-soft break-all">{url}</p>
          <button onClick={() => navigator.clipboard.writeText(url)} className="mt-2 eyebrow hover:text-ink">Copy URL</button>
        </div>
      ) : null}
    </div>
  );
}

function sampleShape(table: TableName): Record<string, any> {
  switch (table) {
    case "photographs": return { title: "", caption: "", description: "", image_url: "", year: null, location: "", tags: [], medium: "", featured: false, published: true };
    case "essays": return { slug: "", title: "", subtitle: "", excerpt: "", body: "", cover_image_url: "", year: null, tags: [], featured: false, published: true };
    case "photo_essays": return { slug: "", title: "", subtitle: "", intro: "", body: "", cover_image_url: "", year: null, location: "", tags: [], featured: false, published: true };
    case "projects": return { slug: "", title: "", subtitle: "", description: "", body: "", cover_image_url: "", year_start: null, year_end: null, status: "", tags: [], featured: false, published: true };
    case "collections": return { slug: "", title: "", subtitle: "", description: "", cover_image_url: "", featured: false, published: true };
    case "timeline_entries": return { year: null, month: null, title: "", body: "", image_url: "", kind: "", published: true };
    case "categories": return { slug: "", name: "", description: "", kind: "", position: 0 };
    case "tags": return { slug: "", name: "" };
    case "site_pages": return { slug: "", title: "", body: "" };
  }
}