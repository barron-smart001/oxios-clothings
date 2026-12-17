IMPORTANT DESIGN REFERENCE UPDATE:

I have added a PDF containing the approved Princes Luxury website UI design.

Before writing or modifying any UI code, locate and inspect the PDF in the project workspace.

Treat the PDF as the visual source of truth. Study every page and screenshot inside it.

Your implementation must closely reproduce the supplied design, including:
- Exact colour scheme.
- Layout and positioning.
- Typography.
- Component dimensions.
- Spacing and alignment.
- Image proportions.
- Navigation and interactions.
- Overall visual identity.

Do not substitute your own design preferences or redesign the approved UI.

The README.md remains the master technical and functional specification, while the PDF controls the visual design.

Where the PDF does not specify responsive behaviour, intelligently adapt the approved design for mobile, tablet, laptop and desktop without losing its identity.

Do not begin implementation until you have inspected the reference and understood the design.

If you cannot access or properly inspect the PDF, tell me instead of guessing.

## Shared admin price management

The storefront includes a private admin dashboard at `/admin`. Product prices are stored in Supabase so an authorised administrator can update them for all shoppers. Product reads are public; price updates require an authenticated account listed in `public.store_admins`. PostgreSQL row-level security is the authority for access checks. The browser only receives the Supabase publishable/anon key; never put a service-role key in a `NEXT_PUBLIC_` variable.

### Connect Supabase

1. Create a Supabase project and run [`supabase/migrations/20261217000000_storefront.sql`](./supabase/migrations/20261217000000_storefront.sql) in the Supabase SQL Editor.
2. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` using the project URL and publishable/anon key. Restart the Next.js server after changing environment variables.
3. In Supabase Authentication, create the store administrator account. Disable public sign-ups if customers should not be able to create accounts.
4. Grant that account admin access from the SQL Editor, replacing the email with the administrator's exact sign-in email:

   ```sql
   insert into public.store_admins (user_id)
   select id from auth.users where email = 'admin@example.com'
   on conflict (user_id) do nothing;
   ```

5. Visit `/admin` to sign in and edit prices. Changes are shared with the storefront using Supabase Realtime. If Realtime is not enabled for `public.products`, enable it in the Supabase dashboard.

Until Supabase credentials are configured, the shop shows its sample prices and the admin dashboard displays a setup notice. No admin credentials or service-role key are stored in this repository.

## Shopping bag and WhatsApp checkout

Shoppers can open product details, choose a size, add multiple products to the bag, and adjust item quantities before checkout. The WhatsApp checkout opens a prefilled order containing each product, selected size, quantity, and the total.

Set `NEXT_PUBLIC_WHATSAPP_NUMBER` in `.env.local` to the boutique's WhatsApp number in international format using digits only (for example, `2348012345678`, without `+`, spaces, or punctuation). If it is unset, WhatsApp opens the prefilled order and the shopper can choose a conversation.