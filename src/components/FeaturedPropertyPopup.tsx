import { useEffect, useState } from 'react';
import { Link } from '@tanstack/react-router';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { PropertyVideos } from './PropertyListing';
import type { SaleListing } from '@/lib/listings';

export function FeaturedPropertyPopup({ listings }: { listings: SaleListing[] }) {
  const featured = listings.find(listing => listing.status === 'active' && listing.is_featured_popup);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    try { setOpen(Boolean(featured) && sessionStorage.getItem('parko-property-dismissed') !== 'true'); }
    catch { setOpen(Boolean(featured)); }
  }, [featured?.id]);
  function dismiss() {
    setOpen(false);
    try { sessionStorage.setItem('parko-property-dismissed', 'true'); } catch { /* Storage can be unavailable in private browsing. */ }
  }
  if (!featured) return null;
  return <Dialog open={open} onOpenChange={value => { if (!value) dismiss(); }}>
    <DialogContent className="w-[calc(100%-2rem)] max-w-3xl max-h-[90dvh] overflow-y-auto rounded-xl p-5 sm:p-8">
      <p className="text-xs font-bold tracking-[0.2em] text-accent">EXCLUSIVE PROPERTY OPPORTUNITY</p>
      <DialogTitle className="pr-5 font-display text-2xl sm:text-3xl font-extrabold leading-tight">{featured.title}</DialogTitle>
      <DialogDescription className="whitespace-pre-line leading-relaxed">{featured.description_text}</DialogDescription>
      <PropertyVideos listing={featured} />
      <div className="flex flex-col sm:flex-row gap-3">
        <Link to="/contact" onClick={dismiss} className="rounded-md bg-accent px-6 py-3 text-center font-bold text-accent-foreground">Contact Us</Link>
        <button onClick={dismiss} className="rounded-md border border-border px-6 py-3 font-semibold">Exit</button>
      </div>
    </DialogContent>
  </Dialog>;
}
