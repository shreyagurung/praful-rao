## Diagnosis

Verified in the database:
- **Rows exist and are published**: photographs 8/8, essays 3/3, photo_essays 2/2, projects 3/3, timeline 12/12.
- **RLS policies are correct**: `anon` + `authenticated` can SELECT rows where `published = true`.
- **GRANTs are missing**: `information_schema.role_table_grants` returns **zero rows** for `anon`, `authenticated`, or `service_role` on any of these tables.

Supabase's Data API (PostgREST) requires explicit table-level GRANTs in addition to RLS. With no GRANTs, every read returns empty — which is exactly what the network log shows (`"photographs":[], "essays":[], ...`).

## Fix

One migration that adds the missing GRANTs to every content/CMS table. No schema changes, no policy changes, no data changes.

Tables covered: `photographs`, `essays`, `photo_essays`, `photo_essay_plates`, `projects`, `collections`, `collection_photographs`, `timeline_entries`, `categories`, `tags`, `site_pages`.

Per table:
- `GRANT SELECT` to `anon` (public site reads published rows via RLS)
- `GRANT SELECT, INSERT, UPDATE, DELETE` to `authenticated` (admin CMS via RLS)
- `GRANT ALL` to `service_role` (server-side / admin operations)

`user_roles` intentionally keeps its stricter grants (no anon).

## Verification

After the migration runs I'll:
1. Re-query `role_table_grants` to confirm grants exist.
2. Reload the site — `/photography`, `/writing`, `/photo-essays`, `/projects`, `/timeline` should now show all seeded entries.

No frontend code changes are needed; the queries in `src/lib/queries.functions.ts` are correct.