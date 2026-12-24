// Signs only the storage paths referenced by already-public website rows; the bucket has no client read policy.
export async function resolveMedia<T>(value:T):Promise<T>{
 const serialized=JSON.stringify(value);
 const paths=[...new Set([...serialized.matchAll(/"storage:([^"\\]+)"/g)].map(match=>match[1]!))];
 if(!paths.length)return value;
 const { supabaseAdmin: client } = await import('@/integrations/supabase/client.server');
 const result=await client.storage.from('website-media').createSignedUrls(paths,3600);
 if(result.error)throw new Error('Website media could not be loaded.');
 let output=serialized;
 const publicUrl=import.meta.env['VITE_SUPABASE_URL'];
 for(const item of result.data){if(item.signedUrl&&item.path){const signed=new URL(item.signedUrl); const url=publicUrl?publicUrl.replace(/\/$/,'')+signed.pathname+signed.search:item.signedUrl;output=output.split(JSON.stringify('storage:'+item.path)).join(JSON.stringify(url));}}
 return JSON.parse(output) as T;
}
