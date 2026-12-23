import { resolveMedia } from "./media.server";
import { createServerFn } from '@tanstack/react-start';
import { createClient } from '@supabase/supabase-js';
import type { Database } from '@/integrations/supabase/types';
export const getWebsiteContent = createServerFn({ method: 'GET' }).handler(async () => {
  const key = process.env['SUPABASE_PUBLISHABLE_KEY']!;
  const client = createClient<Database>(process.env['SUPABASE_URL']!, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { fetch: (input, init) => {
      const headers = new Headers(init?.headers);
      if (key.startsWith('sb_') && headers.get('Authorization') === `Bearer ${key}`) headers.delete('Authorization');
      headers.set('apikey', key); return fetch(input, { ...init, headers });
    } },
  });
  const content: Record<string,string> = {};
  let offset = 0;
  for (;;) {
    const { data, error } = await client.from('website_content').select('key,value').order('key').range(offset, offset + 199);
    if (error) throw new Error('Website content could not be loaded.');
    for (const row of data) content[row.key] = row.value;
    if (!data.length) break;
    offset += data.length;
  }
  const { data, error } = await client.from('website_collections').select('key,items');
  if (error) throw new Error('Website collections could not be loaded.');
  const collections = Object.fromEntries(data.map(row => [row.key,row.items]));
  return resolveMedia({ content, collections },client);
});
