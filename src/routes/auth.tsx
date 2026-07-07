import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { SiteShell, PageHeader } from "@/components/site/site-shell";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Editor sign in — Praful Rao Archive" },
      { name: "description", content: "Sign in to manage the archive." },
      { name: "robots", content: "noindex" },
    ],
  }),
  errorComponent: ({ error }) => <div className="p-10">{error.message}</div>,
  notFoundComponent: () => <div className="p-10">Not found.</div>,
  component: AuthPage,
});

function AuthPage() {
  const nav = useNavigate();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) nav({ to: "/admin" });
    });
  }, [nav]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      if (mode === "signin") {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      } else {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: window.location.origin + "/admin" },
        });
        if (error) throw error;
      }
      nav({ to: "/admin" });
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <SiteShell>
      <PageHeader eyebrow="Editor access" title="Sign in" description="The archive is open to all readers. Editing requires an editor account." />
      <div className="mx-auto max-w-md px-6 md:px-10 py-16">
        <form onSubmit={submit} className="space-y-6">
          <div>
            <label className="eyebrow block mb-2">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border-b border-ink/40 bg-transparent pb-2 font-serif text-lg focus:outline-none focus:border-ink"
            />
          </div>
          <div>
            <label className="eyebrow block mb-2">Password</label>
            <input
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border-b border-ink/40 bg-transparent pb-2 font-serif text-lg focus:outline-none focus:border-ink"
            />
          </div>
          {error ? <p className="text-sm text-destructive">{error}</p> : null}
          <button
            type="submit"
            disabled={busy}
            className="w-full bg-ink text-paper py-3 eyebrow !text-paper hover:bg-ink/85 transition-colors disabled:opacity-50"
          >
            {busy ? "…" : mode === "signin" ? "Sign in" : "Create account"}
          </button>
          <button type="button" onClick={() => setMode(mode === "signin" ? "signup" : "signin")} className="eyebrow hover:text-ink block w-full text-center">
            {mode === "signin" ? "Create an editor account" : "I already have an account"}
          </button>
        </form>
        <p className="mt-12 text-sm font-serif italic text-ink-soft">
          Newly created accounts have no editing rights by default. An administrator must grant the editor role.
        </p>
      </div>
    </SiteShell>
  );
}