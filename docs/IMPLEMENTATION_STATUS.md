# TAKA PLATFORM — Implementation Status (Dec 8, 2025)

_Status icons: ✅ fully implemented, 🟡 partially implemented, ❌ not implemented._

## Auth — 🟡
- ✅ Tenant onboarding + session cookies work via `app/api/auth/register-tenant/route.ts`, `app/api/auth/login/route.ts`, `lib/auth/session.ts`, and `middleware.ts`, so admins can create tenants, log in, and access `(tenant)` routes with signed JWT cookies.
- ⚠️ Spec-mandated Supabase Auth, magic links, and CAPTCHA/rate limiting are missing—`app/api/auth/register-tenant/route.ts` and `app/api/auth/login/route.ts` rely on custom bcrypt logic with no bot protection, and no code integrates Supabase Auth.

## Events — 🟡
- ✅ Tenant CRUD + validation exist: `app/api/events/route.ts`, `app/api/events/[eventId]/route.ts`, and `lib/events/pricing.ts`/`lib/events/rules.ts` enforce pricing rules, while `app/(tenant)/events/*` and `app/(public)/t/[tenantSlug]/e/[eventSlug]/page.tsx` handle editing and public display.
- ✅ Participant flows cover private + public contexts: `app/api/events/[eventId]/participants/route.ts`, `app/api/public/events/[tenantSlug]/[eventSlug]/register/route.ts`, and `app/api/contact/b2c/*` keep capacity in sync and start Stripe checkout through `lib/payments/checkout.ts`.
- ⚠️ Manual/cash registrations, consent emailing, reminder automation, and guide logistics are absent—the participant APIs always set `paymentType` to `ONLINE`, never send emails, and no background jobs exist for reminders or consent links.

## B2B — 🟡
- ✅ Landing builder exposes a configurable B2B mode: `app/(tenant)/landings/[landingId]/_components/block-card.tsx` plus `app/api/landings/[landingId]/blocks/[blockId]/route.ts` let tenants toggle company fields/hike-type dropdowns, and the public toggle lives in `app/(public)/[tenantSlug]/go/[landingSlug]/_components/contact-form-block.tsx`.
- ✅ Autosave/submit endpoints `app/api/contact/b2b/autosave/route.ts` and `app/api/contact/b2b/submit/route.ts` persist `B2BLead` rows and capture marketing consent with `lib/contact/consent.ts`.
- ❌ The remaining lifecycle (B2B deals, invoices, PDF/email generation) is not implemented—no route or UI references `B2BDeal`/`B2BInvoice` outside `prisma/schema.prisma`.

## Contact Forms — 🟡
- ✅ The unified landing contact block (`app/(public)/[tenantSlug]/go/[landingSlug]/_components/contact-form-block.tsx`) uses autosave + submit handlers in `app/api/contact/b2c/*` and `app/api/contact/b2b/*`, recalculates pricing, and stores consent snapshots via `lib/contact/consent.ts`.
- ✅ Tenant-specific copy + configuration can be edited through `app/(tenant)/settings/_components/contact-form-copy-form.tsx`, `app/api/tenant/contact-copy/route.ts`, and the block editor at `app/(tenant)/landings/[landingId]/_components/block-card.tsx`.
- ⚠️ The standalone `ContactForm` / `ContactFormField` / `Lead` models remain unused, and there is no `/embed/form/{formId}` route, so reusable/embeddable forms from the spec are not available.

## Landing Builder — 🟡
- ✅ Tenants can create/edit/delete landings in `app/(tenant)/landings/page.tsx` and `app/(tenant)/landings/[landingId]/page.tsx`, the APIs in `app/api/landings/[landingId]/*` mutate blocks, and the public renderer `app/(public)/[tenantSlug]/go/[landingSlug]/page.tsx` outputs hero/gallery/FAQ/contact blocks with visibility controls.
- ⚠️ Versioning/publish workflows are incomplete: although `LandingVersion` and `publishedVersionId` exist in `prisma/schema.prisma`, no code records snapshots or updates `publishedVersionId`, and publishing only toggles `status`.
- ⚠️ The spec’s ISR/SSG expectations are unmet—the public landing route declares `runtime = "nodejs"` and queries Prisma on every request, and no `revalidatePath`/ISR hooks fire after edits.

## Payments — 🟡
- ✅ Stripe checkout is wired for B2C: `app/api/public/events/[tenantSlug]/[eventSlug]/register/route.ts`, `app/api/contact/b2c/submit/route.ts`, and `app/api/events/[eventId]/participants/[participantId]/checkout/route.ts` create sessions through `lib/payments/checkout.ts`, while `app/api/payments/stripe/webhook/route.ts` marks participants paid and issues receipts via `lib/payments/receipts.ts`.
- ✅ Tenants can switch between `STRIPE` and `MANUAL` modes using `app/(tenant)/settings/_components/payment-mode-form.tsx` plus `app/api/tenant/payment-mode/route.ts`, which changes how the B2C contact submit handler responds.
- ⚠️ B2B invoices, PDF generation, payouts, refunds, and manual cash reconciliation are missing—`B2BInvoice` is unused, and manual mode only returns `{ status: 'submitted' }` without bookkeeping.

## Analytics — 🟡
- ✅ A lightweight dashboard exists: `app/api/dashboard/summary/route.ts` aggregates participants, receipts, and upcoming events, and `app/(tenant)/dashboard/page.tsx` renders cards plus latest participants.
- ⚠️ Page views, conversion funnels, expenses, CAC, and tenant-level revenue breakdowns are not implemented—no code writes to `PageView`, `ConversionEvent`, `GlobalExpense`, or `EventExpense` despite those models living in `prisma/schema.prisma`.

## Superadmin — ❌
- `middleware.ts` enforces SUPERADMIN-only routes, but `app/(superadmin)/home/page.tsx` is just a placeholder; there is no tenant list, impersonation, suspension/reactivation UI, or platform analytics.

## AI Module — ❌
- The repo lacks any OpenAI/GPT dependency (`package.json` contains no AI SDK) and there are no helpers under `lib/` or `app/api` that generate landing copy, marketing ideas, or email drafts.

## Security — 🟡
- ✅ Auth cookies are HttpOnly (see `lib/auth/cookies.ts`), tenant APIs must pass `withTenantRoute` (`lib/tenants/index.ts`), and marketing consents store IP + user-agent in `lib/contact/consent.ts`, so core data isolation works.
- ⚠️ Critical safeguards remain missing: no Supabase Auth integration, no CAPTCHA or rate limiting on public endpoints like `app/api/contact/*` or `app/api/auth/register-tenant/route.ts`, consent templates are unused, and there is no GDPR delete/audit tooling.

## Performance — 🟡
- ✅ Server logic consistently filters by tenant (`withTenantRoute` + Prisma filters in `app/api/events/route.ts`, `app/api/dashboard/summary/route.ts`), and `prisma/schema.prisma` defines baseline indexes on `tenantId`.
- ⚠️ Required optimizations are absent: `app/(tenant)/participants/page.tsx`/`app/(tenant)/dashboard/page.tsx` fetch entire datasets without pagination, public landings (`app/(public)/[tenantSlug]/go/[landingSlug]/page.tsx`) are fully dynamic instead of ISR/SSG, and there is no background job/queue for heavy work (emails, PDFs, analytics) as the spec mandates.