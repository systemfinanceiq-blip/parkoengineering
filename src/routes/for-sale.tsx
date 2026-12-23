import { createFileRoute } from '@tanstack/react-router';
import { useSuspenseInfiniteQuery } from '@tanstack/react-query';
import { saleListingsOptions } from '@/lib/listings';
import { SiteLayout } from '@/components/SiteLayout';
import { PageHeader } from '@/components/PageHeader';
import { PropertyListing } from '@/components/PropertyListing';
export const Route = createFileRoute('/for-sale')({
  loader: ({ context }) => context.queryClient.ensureInfiniteQueryData(saleListingsOptions()),
  head: () => ({ meta: [
    { title: 'Properties For Sale | Parko Engineering' },
    { name: 'description', content: 'Explore property investment opportunities in Ghana, including five uncompleted apartment buildings in Apollonia City. Contact Parko to book a viewing.' },
    { property: 'og:title', content: 'Properties For Sale | Parko Engineering' },
    { property: 'og:description', content: 'Discover properties available for sale and book your viewing with Parko P. Engineering Ltd.' },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
  ], links: [{ rel: 'canonical', href: 'https://parkoengineering.com/for-sale' }] }),
  errorComponent: () => <SiteLayout><p className="container-wide py-20">Listings could not be loaded. Please refresh to try again.</p></SiteLayout>,
  notFoundComponent: () => <SiteLayout><p className="container-wide py-20">Listing not found.</p></SiteLayout>,
  component: ForSalePage,
});
function ForSalePage() {
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } = useSuspenseInfiniteQuery(saleListingsOptions());
  return <SiteLayout><PageHeader eyebrow="FOR SALE" title="Your Next Investment\nStarts Here" subtitle="Explore our available properties. Speak with our team to arrange a viewing." />
    <section className="container-wide py-12 md:py-20"><div className="grid gap-8 xl:grid-cols-2">{data.pages.flat().map(listing => <PropertyListing key={listing.id} listing={listing} />)}</div>
    {!data.pages.flat().length && <p>No properties are available at the moment. Please contact us for upcoming opportunities.</p>}{hasNextPage && <button disabled={isFetchingNextPage} onClick={() => fetchNextPage()} className="mt-8 rounded-md border border-border px-6 py-3 font-semibold">{isFetchingNextPage ? "Loading…" : "Load More Properties"}</button>}</section>
  </SiteLayout>;
}
