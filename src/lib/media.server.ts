import type { SupabaseClient } from '@supabase/supabase-js';
import type { Database } from '@/integrations/supabase/types';
export async function resolveMedia<T>(value:T,client:SupabaseClient<Database>):Promise<T>{
 const serialized=JSON.stringify(value);
 const paths=[...new Set([...serialized.matchAll(/"storage:([^"\\]+)"/g)].map(match=>match[1]!))];
 if(!paths.length)return value;
 const result=await client.storage.from('website-media').createSignedUrls(paths,3600);
 if(result.error)throw new Error('Website media could not be loaded.');
 let output=serialized;
 const publicUrl=import.meta.env['VITE_SUPABASE_URL'];
 for(const item of result.data){if(item.signedUrl&&item.path){const signed=new URL(item.signedUrl); const url=publicUrl?publicUrl.replace(/\/$/,'')+signed.pathname+signed.search:item.signedUrl;output=output.split(JSON.stringify('storage:'+item.path)).join(JSON.stringify(url));}}
 return JSON.parse(output) as T;
}
