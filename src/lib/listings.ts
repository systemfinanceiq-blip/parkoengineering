import { infiniteQueryOptions, queryOptions } from '@tanstack/react-query';
import { getSaleListings } from './listings.functions';
import type { Tables } from '@/integrations/supabase/types';
export type SaleListing = Tables<'for_sale_ads'>;
export const featuredListingOptions = () => queryOptions({queryKey:['for-sale','featured'],queryFn:()=>getSaleListings({data:{featuredOnly:true,offset:0}}),staleTime:0});
export const saleListingsOptions = () => infiniteQueryOptions({ queryKey: ['for-sale','list'], initialPageParam:0, queryFn: ({pageParam}) => getSaleListings({data:{offset:pageParam,featuredOnly:false}}), getNextPageParam:(last,pages)=>last.length?pages.reduce((total,page)=>total+page.length,0):undefined, staleTime: 0 });
