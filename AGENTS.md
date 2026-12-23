# Project architecture
- Keep the existing TanStack Start route structure; public content renders through WebsiteContent primitives so the admin editor can update wording and media without changing layouts.
- Store property listings, website overrides, and editable collections in Lovable Cloud; enforce editing rights through user_roles and RLS, never client email checks.
- Keep the admin portal under the authenticated layout and verify roles in every server function, because a page guard alone cannot secure content writes.
- Store uploaded website media in the private website-media bucket and resolve storage references to temporary links during public reads, because workspace policy blocks public buckets.
