CREATE TABLE public.for_sale_ads (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 title text NOT NULL,
 description_text text NOT NULL,
 video_url_1 text NOT NULL DEFAULT '',
 video_url_2 text NOT NULL DEFAULT '',
 is_featured_popup boolean NOT NULL DEFAULT false,
 status text NOT NULL DEFAULT 'active' CHECK (status IN ('active','archived')),
 created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.for_sale_ads TO anon, authenticated;
GRANT ALL ON public.for_sale_ads TO service_role;
ALTER TABLE public.for_sale_ads ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Visitors read active listings" ON public.for_sale_ads FOR SELECT TO anon, authenticated USING (status = 'active');
CREATE UNIQUE INDEX for_sale_ads_one_featured ON public.for_sale_ads (is_featured_popup) WHERE is_featured_popup AND status = 'active';
CREATE INDEX for_sale_ads_status_created ON public.for_sale_ads (status, created_at DESC, id DESC);
INSERT INTO public.for_sale_ads (title,description_text,video_url_1,video_url_2,is_featured_popup) VALUES (
'HOT PROPERTY DEAL – APOLLONIA CITY!',
'Five uncompleted apartment buildings on a 70 × 90 plot are available for sale. A prime investment opportunity!

DON’T WAIT! CALL NOW TO BOOK YOUR VIEWING AND SECURE THIS PROPERTY BEFORE IT’S GONE!

Call/WhatsApp: 0247253905 / 0572011270

PARKO P. ENGINEERING LTD
Your Trusted Partner in Real Estate & Construction.',
'/__l5e/assets-v1/056709fd-90bc-4660-ba2f-cd98b4e09cca/apollonia-property-1.mp4',
'/__l5e/assets-v1/3809b8fc-6e2f-438f-8e32-d60e9422fd15/apollonia-property-2.mp4',true);