import { resolveMedia } from "./media.server";
import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { createClient } from '@supabase/supabase-js';
import type { Database } from '@/integrations/supabase/types';

export const getSaleListings = createServerFn({ method: 'GET' }).inputValidator(z.object({offset:z.number().int().nonnegative().default(0),featuredOnly:z.boolean().default(false)}).default({offset:0,featuredOnly:false})).handler(async ({data}) => {
  const key = process.env['SUPABASE_PUBLISHABLE_KEY']!;
  const client = createClient<Database>(process.env['SUPABASE_URL']!, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { fetch: (input, init) => {
      const headers = new Headers(init?.headers);
      if (key.startsWith('sb_') && headers.get('Authorization') === `Bearer ${key}`) headers.delete('Authorization');
      headers.set('apikey', key);
      return fetch(input, { ...init, headers });
    } },
  });
  let query = client.from('for_sale_ads').select('*').eq('status', 'active').order('created_at', { ascending: false }).order('id', { ascending: false });
  if(data.featuredOnly) query=query.eq('is_featured_popup',true);
  const result = await query.range(data.offset,data.offset+(data.featuredOnly?0:29));
  if (result.error) throw new Error('Property listings could not be loaded. Please try again.');
  return resolveMedia(result.data,client);
});
