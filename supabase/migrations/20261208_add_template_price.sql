ALTER TABLE public.templates ADD COLUMN IF NOT EXISTS price NUMERIC(10,2) NOT NULL DEFAULT 0 CHECK (price >= 0);
ALTER TABLE public.templates ADD COLUMN IF NOT EXISTS preview_url TEXT;
REVOKE SELECT ON public.templates FROM anon;
GRANT SELECT (id,title,category,description,access,price,status,preview_url,slide_count,created_at,updated_at) ON public.templates TO anon;
