# CRYPTOPULSE

Professional dark editorial crypto news website built with Next.js App Router, TypeScript, Tailwind CSS v4 and Supabase.

## Features
- Editorial homepage with lead story, latest newswire and topic sections
- Latest news, category, search and article routes
- Supabase-ready server-side data access
- Sample data fallback when Supabase credentials are not configured or the table has no public records
- Responsive dark financial-news design
- Original publisher links and attribution

## 1. Install
Requires Node.js 20.9+.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## 2. Connect your existing Supabase project
Edit `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_PUBLISHABLE_OR_ANON_KEY
```

The website reads the original core columns from `public.articles`:
- `id`, `source_id`, `title`, `description`, `canonical_url`, `author`, `published_at`

It then looks up source names in `public.sources` using `id`, `name`, and `slug`. It derives a display category and URL slug in application code, so the initial site can work without first adding optional presentation columns. It uses sample content only when Supabase is not configured, the table has no visible records, or a query fails.

**Never put a Supabase service-role/secret key in `NEXT_PUBLIC_*` variables.** The public browser-facing key must be publishable/anon, with Row Level Security protecting records.

## 3. Database requirements
The website requires read access through Supabase Row Level Security. Your existing schema has RLS enabled and no public policies according to the project setup, so add a read-only policy after confirming that the articles you ingest are suitable for public display:

```sql
CREATE POLICY "Public can read articles"
ON public.articles
FOR SELECT
TO anon, authenticated
USING (true);

CREATE POLICY "Public can read active sources"
ON public.sources
FOR SELECT
TO anon, authenticated
USING (is_active = true);
```

Only create these if equivalent policies do not already exist. These policies grant public read access, not write access. If you later add a moderation workflow, change the article policy to filter on an `is_public` or approval field.

## 4. RSS collector integration
Keep Make.com as the ingestion writer. Its upsert should populate:
- `source_id`
- `external_id`
- `title`
- `description`
- `canonical_url`
- `author`
- `published_at`
- `extraction_status`
- `ai_processing_status`

For a richer feed, a later normalization step can persist:
- `category` from RSS categories or a classifier
- `image_url` from RSS media thumbnails when reuse is permitted
- `summary` from the description or an approved summarizer
- `is_public` after editorial validation, if moderation is introduced

## 5. Important implementation notes
- Sample articles are illustrative placeholders. Their `example.com` links are not real news links.
- Article routes use `/news/[slug]` when a slug exists. Until slugs are populated, homepage cards link directly to the original publisher.
- The category pages filter the category field; they will show an empty state until categories are populated.
- Search currently searches the fetched page dataset (up to 40 items). Upgrade to PostgreSQL full-text search for a large production archive.
- The article detail page intentionally displays a short excerpt and links to the publisher, rather than republishing full copyrighted articles.
- Configure `metadataBase` in `app/layout.tsx` to your actual production domain before launch.

## Deployment
Deploy to Vercel or Netlify with the two environment variables above. Run `npm run build` before production deployment.
