GRANT SELECT ON public.photographs TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.photographs TO authenticated;
GRANT ALL ON public.photographs TO service_role;

GRANT SELECT ON public.essays TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.essays TO authenticated;
GRANT ALL ON public.essays TO service_role;

GRANT SELECT ON public.photo_essays TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.photo_essays TO authenticated;
GRANT ALL ON public.photo_essays TO service_role;

GRANT SELECT ON public.photo_essay_plates TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.photo_essay_plates TO authenticated;
GRANT ALL ON public.photo_essay_plates TO service_role;

GRANT SELECT ON public.projects TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.projects TO authenticated;
GRANT ALL ON public.projects TO service_role;

GRANT SELECT ON public.collections TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.collections TO authenticated;
GRANT ALL ON public.collections TO service_role;

GRANT SELECT ON public.collection_photographs TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.collection_photographs TO authenticated;
GRANT ALL ON public.collection_photographs TO service_role;

GRANT SELECT ON public.timeline_entries TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.timeline_entries TO authenticated;
GRANT ALL ON public.timeline_entries TO service_role;

GRANT SELECT ON public.categories TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.categories TO authenticated;
GRANT ALL ON public.categories TO service_role;

GRANT SELECT ON public.tags TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.tags TO authenticated;
GRANT ALL ON public.tags TO service_role;

GRANT SELECT ON public.site_pages TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.site_pages TO authenticated;
GRANT ALL ON public.site_pages TO service_role;