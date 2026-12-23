import { queryOptions } from '@tanstack/react-query';
import { getWebsiteContent } from './website.functions';
export const websiteOptions = () => queryOptions({ queryKey: ['website-content'], queryFn: () => getWebsiteContent(), staleTime: 30_000 });
export const textKey = (text: string) => 'text:' + text.replace(/\s+/g, ' ').trim().toLowerCase();
