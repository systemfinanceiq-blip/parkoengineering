import { createContext, useContext } from 'react';
import type { ReactNode, ComponentProps } from 'react';
import { useSuspenseQuery } from '@tanstack/react-query';
import { websiteOptions, textKey } from '@/lib/website';
const WebsiteContext = createContext<{content: Record<string,string>; collections: Record<string,unknown>}>({content:{},collections:{}});
export function WebsiteContentProvider({children}: {children:ReactNode}) {
 const {data} = useSuspenseQuery(websiteOptions());
 return <WebsiteContext.Provider value={data}>{children}</WebsiteContext.Provider>;
}
export function ContentValue({value}: {value:ReactNode}) {
 const {content} = useContext(WebsiteContext);
 return <>{typeof value === 'string' ? (content[textKey(value)] ?? value) : value}</>;
}
export function useContentCollection<T>(key:string, fallback:T[]):T[] {
 const {collections} = useContext(WebsiteContext);
 return Array.isArray(collections[key]) ? collections[key] as T[] : fallback;
}
export function ContentImage({contentKey,...props}:ComponentProps<'img'> & {contentKey:string}) {
 const {content} = useContext(WebsiteContext);
 return <img {...props} src={content[contentKey] ?? props.src} />;
}
export function ContentVideo({contentKey,...props}:ComponentProps<'video'> & {contentKey:string}) {
 const {content} = useContext(WebsiteContext);
 return <video {...props} src={content[contentKey] ?? props.src} />;
}

export function useContentText(value:string):string { const {content}=useContext(WebsiteContext);return content[textKey(value)] ?? value; }

export function useContentSetting(key:string,fallback:string):string { const {content}=useContext(WebsiteContext);return content[key] ?? fallback; }
export function ContentAnchor(props:ComponentProps<'a'>) {
 const {content}=useContext(WebsiteContext);
 const original=props.href ?? '';
 const href=content['link:'+original] ?? original;
 return <a {...props} href={href} onClick={href !== original ? undefined : props.onClick}/>;
}
