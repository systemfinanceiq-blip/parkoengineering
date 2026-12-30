import { useEffect, useRef, useState } from 'react';
import { Link } from '@tanstack/react-router';
import { Play } from 'lucide-react';
import type { SaleListing } from '@/lib/listings';
import clip1 from '@/assets/apollonia-property-1.mp4.asset.json';
import clip2 from '@/assets/apollonia-property-2.mp4.asset.json';
import poster1 from '@/assets/apollonia-property-1-poster.jpg.asset.json';
import poster2 from '@/assets/apollonia-property-2-poster.jpg.asset.json';
import landsVideo from '@/assets/lands-properties-1.mp4.asset.json';
import landsPoster from '@/assets/lands-properties-1-poster.jpg.asset.json';

const POSTERS: Record<string, string> = {
  [clip1.url]: poster1.url,
  [clip2.url]: poster2.url,
  [landsVideo.url]: landsPoster.url,
};

function PropertyVideo({ url, label }: { url: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  // The button appears only once the page is interactive, so it never covers the video's own controls while doing nothing.
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  function start() {
    const video = ref.current;
    if (!video) return;
    setStarted(true);
    // Starting from our own button works even where the browser's built-in play control ignores a video that has not loaded yet.
    void video.play().catch(() => setStarted(false));
  }
  return <div className="relative">
    <video ref={ref} aria-label={label} src={url} poster={POSTERS[url]} controls playsInline preload="none" onPlay={() => setStarted(true)} className="aspect-[4/3] w-full rounded-lg bg-primary object-contain" />
    {ready && !started && <button type="button" onClick={start} aria-label={`Play ${label}`} className="absolute inset-0 flex items-center justify-center rounded-lg bg-primary/30">
      <span className="flex size-16 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-lg"><Play className="size-7 translate-x-0.5 fill-current" aria-hidden="true" /></span>
    </button>}
  </div>;
}
export function PropertyVideos({ listing }: { listing: SaleListing }) {
  return <div className="grid gap-4 sm:grid-cols-2">
    {[listing.video_url_1, listing.video_url_2].map((url, index) => url && <PropertyVideo key={`${index}-${url}`} url={url} label={`${listing.title} — video ${index + 1}`} />)}
  </div>;
}
export function PropertyListing({ listing }: { listing: SaleListing }) {
  return <article className="rounded-xl border border-border bg-card p-5 md:p-8 space-y-6">
    <p className="text-xs font-bold tracking-[0.2em] text-accent">AVAILABLE FOR SALE</p>
    <h2 className="font-display text-2xl md:text-3xl font-extrabold">{listing.title}</h2>
    <p className="whitespace-pre-line text-sm leading-relaxed text-muted-foreground">{listing.description_text}</p>
    <PropertyVideos listing={listing} />
    <Link to="/contact" className="inline-flex rounded-md bg-accent px-6 py-3 font-bold text-accent-foreground">Contact Us</Link>
  </article>;
}
