import { useEffect, useState } from 'react';
import { Link } from '@tanstack/react-router';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { PropertyVideos } from './PropertyListing';
import type { SaleListing } from '@/lib/listings';

export function FeaturedPropertyPopup({ listings }: { listings: SaleListing[] }) {
  const featured = listings.filter(listing => listing.status === 'active' && listing.is_featured_popup);
  const featuredKey = featured.map(listing => listing.id).join(',');
  const [open, setOpen] = useState(false);
  useEffect(() => {
    try { setOpen(Boolean(featuredKey) && sessionStorage.getItem('parko-property-dismissed') !== 'true'); }
    catch { setOpen(Boolean(featuredKey)); }
  }, [featuredKey]);
  function dismiss() {
    setOpen(false);
    try { sessionStorage.setItem('parko-property-dismissed', 'true'); } catch { /* Storage can be unavailable in private browsing. */ }
  }
  if (!featured.length) return null;
  return <Dialog open={open} onOpenChange={value => { if (!value) dismiss(); }}>
    <DialogContent className="w-[calc(100%-2rem)] max-w-3xl max-h-[90dvh] overflow-y-auto rounded-xl p-5 sm:p-8">
      <p className="text-xs font-bold tracking-[0.2em] text-accent">EXCLUSIVE PROPERTY OPPORTUNITIES</p>
      <DialogTitle className="pr-5 font-display text-2xl sm:text-3xl font-extrabold leading-tight">Featured Properties</DialogTitle>
      <DialogDescription>Explore our featured properties and contact us to book a viewing.</DialogDescription>
      <div className="space-y-8">
        {featured.map(listing => <section key={listing.id} className="space-y-4 border-t border-border pt-6 first:border-t-0 first:pt-0">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold leading-tight">{listing.title}</h2>
          <p className="whitespace-pre-line leading-relaxed">{listing.description_text}</p>
          <PropertyVideos listing={listing} />
          <Link to="/contact" onClick={dismiss} className="inline-block rounded-md bg-accent px-6 py-3 text-center font-bold text-accent-foreground">Contact Us</Link>
        </section>)}
      </div>
      <button onClick={dismiss} className="rounded-md border border-border px-6 py-3 font-semibold">Exit</button>
    </DialogContent>
  </Dialog>;
}
