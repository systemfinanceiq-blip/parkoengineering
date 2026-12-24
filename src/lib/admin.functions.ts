import { createServerFn } from '@tanstack/react-start';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { z } from 'zod';
const mediaUrl = z.string().refine(value => !value || value.startsWith('storage:') || value.startsWith('/__l5e/assets-v1/') || /^https:\/\//.test(value), 'Use a secure video or image URL.');
export const getAdminData = createServerFn({method:'GET'}).middleware([requireSupabaseAuth]).handler(async ({context}) => {
 const role = await context.supabase.rpc('has_role',{_user_id:context.userId,_role:'admin'});
 if(role.error || !role.data) throw new Error('Only approved admins can access this portal.');
 const listings: import('@/lib/listings').SaleListing[] = [];
 const content: {key:string;value:string}[] = [];
 for(let offset=0;;){
  const result=await context.supabase.from('for_sale_ads').select('*').order('created_at',{ascending:false}).order('id',{ascending:false}).range(offset,offset+199);
  if(result.error)throw new Error('Listings could not be loaded.');
  listings.push(...result.data);if(!result.data.length)break;offset+=result.data.length;
 }
 for(let offset=0;;){
  const result=await context.supabase.from('website_content').select('*').order('key').range(offset,offset+199);
  if(result.error)throw new Error('Content could not be loaded.');
  content.push(...result.data);if(!result.data.length)break;offset+=result.data.length;
 }
 const collections=await context.supabase.from('website_collections').select('*');
 if(collections.error)throw new Error('Collections could not be loaded.');
 return {listings,content,collections:collections.data};
});
export const saveListing = createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator(z.object({id:z.string().uuid().optional(),title:z.string().trim().min(1),description_text:z.string().min(1),video_url_1:mediaUrl,video_url_2:mediaUrl,is_featured_popup:z.boolean(),status:z.enum(['active','archived'])})).handler(async ({data,context})=> {
 const role=await context.supabase.rpc('has_role',{_user_id:context.userId,_role:'admin'});
 if(role.error||!role.data) throw new Error('Only approved admins can edit listings.');
 // The unique index rejects a second featured ad without changing either listing.
 const result = data.id ? await context.supabase.from('for_sale_ads').update(data).eq('id',data.id) : await context.supabase.from('for_sale_ads').insert(data);
 if(result.error) throw new Error(result.error.code==='23505'?'Unfeature the current active announcement before featuring another listing.':'The listing could not be saved.');
 return {saved:true};
});
export const saveWebsiteContent = createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator(z.object({key:z.string().min(1),value:z.string()})).handler(async ({data,context})=> {
 const role=await context.supabase.rpc('has_role',{_user_id:context.userId,_role:'admin'});
 if(role.error||!role.data) throw new Error('Only approved admins can edit website content.');
 if(data.key.startsWith('media:') && data.value && !/^https:\/\//.test(data.value) && !data.value.startsWith('storage:') && !data.value.startsWith('/__l5e/assets-v1/')) throw new Error('Use a secure image or video URL.');
 const result = data.value ? await context.supabase.from('website_content').upsert(data) : await context.supabase.from('website_content').delete().eq('key',data.key);
 if(result.error) throw new Error('Content could not be saved.'); return {saved:true};
});
export const saveCollection = createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator(z.object({key:z.enum(['team','gallery','portfolio']),items:z.array(z.record(z.string(),z.string())).max(100)})).handler(async({data,context})=>{
 const role=await context.supabase.rpc('has_role',{_user_id:context.userId,_role:'admin'});
 if(role.error||!role.data) throw new Error('Only approved admins can edit website content.');
 const result=await context.supabase.from('website_collections').upsert(data);
 if(result.error) throw new Error('Changes could not be saved.'); return {saved:true};
});
