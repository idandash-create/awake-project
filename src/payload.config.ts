import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { s3Storage } from "@payloadcms/storage-s3";
import path from "path";
import { buildConfig } from "payload";
import sharp from "sharp";
import { fileURLToPath } from "url";
import { Media } from "@/collections/Media";
import { Products } from "@/collections/Products";
import { Testimonials } from "@/collections/Testimonials";
import { Users } from "@/collections/Users";
import { SiteSettings } from "@/globals/SiteSettings";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

const payloadSecret =
  process.env.PAYLOAD_SECRET ||
  (process.env.NODE_ENV === "development"
    ? "awake-boards-egypt-development-only-secret"
    : undefined);
const databaseUri =
  process.env.DATABASE_URI ||
  (process.env.NODE_ENV === "development"
    ? "postgresql://postgres:postgres@127.0.0.1:5432/awake_boards_egypt"
    : undefined);

if (!payloadSecret || !databaseUri) {
  throw new Error(
    "PAYLOAD_SECRET and DATABASE_URI are required outside local development. Add them to the protected environment settings.",
  );
}

const storageEnabled = Boolean(
  process.env.S3_BUCKET &&
    process.env.S3_ENDPOINT &&
    process.env.S3_ACCESS_KEY_ID &&
    process.env.S3_SECRET_ACCESS_KEY,
);

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname) },
    meta: {
      titleSuffix: "— Awake Boards Egypt",
    },
  },
  collections: [Users, Media, Products, Testimonials],
  globals: [SiteSettings],
  editor: lexicalEditor(),
  secret: payloadSecret,
  db: postgresAdapter({
    pool: {
      connectionString: databaseUri,
    },
  }),
  sharp,
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
  plugins: storageEnabled
    ? [
        s3Storage({
          collections: {
            media: { prefix: "media" },
          },
          bucket: process.env.S3_BUCKET!,
          config: {
            endpoint: process.env.S3_ENDPOINT,
            region: process.env.S3_REGION || "eu-central-1",
            forcePathStyle: true,
            credentials: {
              accessKeyId: process.env.S3_ACCESS_KEY_ID!,
              secretAccessKey: process.env.S3_SECRET_ACCESS_KEY!,
            },
          },
        }),
      ]
    : [],
});
