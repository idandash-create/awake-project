import type { CollectionConfig } from "payload";

export const Media: CollectionConfig = {
  slug: "media",
  admin: {
    group: "Content",
    useAsTitle: "alt",
  },
  access: {
    read: () => true,
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  upload: {
    mimeTypes: ["image/*", "video/mp4", "video/webm"],
    imageSizes: [
      { name: "card", width: 900, height: 1100, position: "centre" },
      { name: "wide", width: 1800, height: 1100, position: "centre" },
    ],
  },
  fields: [
    {
      name: "alt",
      type: "text",
      required: true,
      label: "Alternative text",
    },
    {
      name: "category",
      type: "select",
      defaultValue: "product",
      options: [
        { label: "Product", value: "product" },
        { label: "Riding", value: "riding" },
        { label: "Egypt", value: "egypt" },
        { label: "Service", value: "service" },
      ],
    },
    {
      name: "credit",
      type: "text",
      admin: { description: "Photographer, creator or Awake asset reference." },
    },
  ],
};

