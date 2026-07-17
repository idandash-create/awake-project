import type { Product } from "@/content/placeholder";
import {
  products as fallbackProducts,
  testimonials as fallbackTestimonials,
} from "@/content/placeholder";

type ProductDocument = {
  name?: string | null;
  shortDescription?: string | null;
  price?: number | null;
  currency?: string | null;
  availability?: string | null;
  whatsappMessage?: string | null;
  specifications?: {
    topSpeedKph?: number | null;
    rideTimeMinutes?: number | null;
    powerKw?: number | null;
    maxRiderWeightKg?: number | null;
  } | null;
  featuredImage?:
    | string
    | {
        url?: string | null;
        alt?: string | null;
        mimeType?: string | null;
      }
    | null;
};

type TestimonialDocument = {
  quote?: string | null;
  name?: string | null;
  detail?: string | null;
};

type SiteSettingsDocument = {
  siteTitle?: string | null;
  headline?: string | null;
  whatsappNumber?: string | null;
  salesEmail?: string | null;
  about?: string | null;
  gallery?: Array<
    | string
    | {
        url?: string | null;
        alt?: string | null;
        mimeType?: string | null;
      }
  > | null;
  safetyNotice?: string | null;
};

const fallbackSettings = {
  siteTitle: "Awake Boards Egypt",
  headline: "Ride the future of water",
  whatsappNumber: "+201270057131",
  salesEmail: "sales@awakeboardsegypt.com",
  about:
    "Awake was founded in Scandinavia. We are the official provider in Egypt, bringing electric boards, batteries, spare parts and specialist electronic-board service closer to every coast.",
  safetyNotice:
    "Current planning guidance is for riders around 100–110 kg depending on the selected model. Final safety, liability and cancellation terms will be published after approval.",
  gallery: [] as Array<{ url: string; alt: string; mimeType: string }>,
};

const accents = ["#21f4d6", "#ff5b2e", "#c7ff35"];

function mapProduct(document: ProductDocument, index: number): Product {
  const specs = document.specifications;
  const media =
    document.featuredImage && typeof document.featuredImage === "object"
      ? document.featuredImage
      : null;

  return {
    name: document.name || `BOARD MODEL ${String(index + 1).padStart(2, "0")}`,
    eyebrow: "AWAKE ELECTRIC BOARD",
    description:
      document.shortDescription || "Official product description will be added from the dashboard.",
    price:
      typeof document.price === "number"
        ? `${new Intl.NumberFormat("en-EG").format(document.price)} ${document.currency || "EGP"}`
        : "PRICE TO BE ADDED",
    speed: specs?.topSpeedKph ? `${specs.topSpeedKph} KM/H` : "— KM/H",
    rideTime: specs?.rideTimeMinutes ? `${specs.rideTimeMinutes} MIN` : "— MIN",
    power: specs?.powerKw ? `${specs.powerKw} KW` : "— KW",
    riderWeight: specs?.maxRiderWeightKg ? `${specs.maxRiderWeightKg} KG` : "100–110 KG",
    accent: accents[index % accents.length],
    availability:
      document.availability === "in-stock"
        ? "In stock"
        : document.availability === "coming-soon"
          ? "Coming soon"
          : document.availability === "unavailable"
            ? "Unavailable"
            : "Ask for availability",
    whatsappMessage: document.whatsappMessage || undefined,
    image: media?.url
      ? {
          url: media.url,
          alt: media.alt || `${document.name || "Awake board"} product image`,
        }
      : undefined,
  };
}

export async function getHomepageContent() {
  if (!process.env.DATABASE_URI) {
    return {
      products: fallbackProducts,
      testimonials: fallbackTestimonials,
      settings: fallbackSettings,
    };
  }

  try {
    const [{ getPayload }, { default: config }] = await Promise.all([
      import("payload"),
      import("@payload-config"),
    ]);
    const payload = await getPayload({ config });

    const [productResult, testimonialResult, settingsResult] = await Promise.all([
      payload.find({
        collection: "products",
        depth: 1,
        limit: 12,
        sort: "createdAt",
        where: { _status: { equals: "published" } },
      }),
      payload.find({
        collection: "testimonials",
        limit: 8,
        sort: "createdAt",
        where: {
          and: [
            { approved: { equals: true } },
            { placeholder: { equals: false } },
          ],
        },
      }),
      payload.findGlobal({ slug: "site-settings" }),
    ]);

    const productDocuments = productResult.docs as unknown as ProductDocument[];
    const testimonialDocuments = testimonialResult.docs as unknown as TestimonialDocument[];
    const settingsDocument = settingsResult as unknown as SiteSettingsDocument;

    return {
      products:
        productDocuments.length > 0
          ? productDocuments.map(mapProduct)
          : fallbackProducts,
      testimonials:
        testimonialDocuments.length > 0
          ? testimonialDocuments.map((item) => ({
              quote: item.quote || "",
              name: item.name || "Awake rider",
              detail: item.detail || "Verified customer",
            }))
          : fallbackTestimonials,
      settings: {
        siteTitle: settingsDocument.siteTitle || fallbackSettings.siteTitle,
        headline: settingsDocument.headline || fallbackSettings.headline,
        whatsappNumber:
          settingsDocument.whatsappNumber || fallbackSettings.whatsappNumber,
        salesEmail: settingsDocument.salesEmail || fallbackSettings.salesEmail,
        about: settingsDocument.about || fallbackSettings.about,
        gallery: (settingsDocument.gallery || []).flatMap((item) => {
          if (typeof item === "string" || !item.url) return [];
          return [
            {
              url: item.url,
              alt: item.alt || "Awake Boards Egypt gallery media",
              mimeType: item.mimeType || "image/jpeg",
            },
          ];
        }),
        safetyNotice:
          settingsDocument.safetyNotice || fallbackSettings.safetyNotice,
      },
    };
  } catch (error) {
    console.error("Payload content unavailable; showing safe placeholders.", error);
    return {
      products: fallbackProducts,
      testimonials: fallbackTestimonials,
      settings: fallbackSettings,
    };
  }
}
