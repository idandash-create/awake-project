# Awake Boards Egypt

Premium catalog and lead-generation website for Awake electric boards in Egypt.

## Stack

- Next.js 16 + React 19
- Tailwind CSS 4
- Three.js via React Three Fiber
- Payload CMS at `/admin`
- Supabase Postgres and S3-compatible Storage

## Local setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env.local` and add your Supabase connection details and a long random `PAYLOAD_SECRET`.

3. Generate the Payload import map and types:

   ```bash
   npm run generate:importmap
   npm run generate:types
   ```

4. Start development:

   ```bash
   npm run dev
   ```

5. Open:

   - Website: `http://localhost:3000`
   - Dashboard: `http://localhost:3000/admin`

The first visit to `/admin` creates the first administrator account.

## Content behavior

- Product cards deliberately show placeholders until products are added through Payload.
- Prices are public fields and product CTAs open WhatsApp at `+20 127 005 7131`.
- Sample testimonials are explicitly marked as placeholders and must be replaced with approved customer statements before launch.
- The procedural Three.js board is an initial experience asset. Replace it later with an authorized optimized GLB/GLTF when Awake provides one.

## Deployment

Connect the repository to the existing Vercel account, add the environment variables there, and point `awakeboardsegypt.com` to the deployment. Use Supabase's pooled Postgres connection string for serverless production.

