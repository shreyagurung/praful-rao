DROP POLICY IF EXISTS photographs_public_read ON public.photographs;
CREATE POLICY photographs_public_read
ON public.photographs
FOR SELECT
TO anon, authenticated
USING (published = true);

DROP POLICY IF EXISTS essays_public_read ON public.essays;
CREATE POLICY essays_public_read
ON public.essays
FOR SELECT
TO anon, authenticated
USING (published = true);

DROP POLICY IF EXISTS photo_essays_public_read ON public.photo_essays;
CREATE POLICY photo_essays_public_read
ON public.photo_essays
FOR SELECT
TO anon, authenticated
USING (published = true);

DROP POLICY IF EXISTS projects_public_read ON public.projects;
CREATE POLICY projects_public_read
ON public.projects
FOR SELECT
TO anon, authenticated
USING (published = true);

DROP POLICY IF EXISTS timeline_public_read ON public.timeline_entries;
CREATE POLICY timeline_public_read
ON public.timeline_entries
FOR SELECT
TO anon, authenticated
USING (published = true);