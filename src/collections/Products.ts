import type { CollectionConfig } from "payload";

export const Products: CollectionConfig = {
  slug: "products",
  admin: {
    group: "Catalog",
    useAsTitle: "name",
    defaultColumns: ["name", "price", "availability", "updatedAt"],
  },
  access: {
    read: ({ req }) =>
      req.user
        ? true
        : {
            _status: { equals: "published" },
          },
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  versions: {
    drafts: true,
    maxPerDoc: 20,
  },
  fields: [
    {
      name: "name",
      type: "text",
      required: true,
    },
    {
      name: "slug",
      type: "text",
      required: true,
      unique: true,
      index: true,
    },
    {
      name: "shortDescription",
      type: "textarea",
      required: true,
    },
    {
      type: "row",
      fields: [
        {
          name: "price",
          type: "number",
          min: 0,
          admin: { width: "50%" },
        },
        {
          name: "currency",
          type: "select",
          defaultValue: "EGP",
          options: ["EGP", "EUR", "USD"],
          admin: { width: "50%" },
        },
      ],
    },
    {
      name: "availability",
      type: "select",
      defaultValue: "inquiry",
      options: [
        { label: "Ask for availability", value: "inquiry" },
        { label: "In stock", value: "in-stock" },
        { label: "Coming soon", value: "coming-soon" },
        { label: "Unavailable", value: "unavailable" },
      ],
    },
    {
      name: "specifications",
      type: "group",
      fields: [
        { name: "topSpeedKph", type: "number", label: "Top speed (km/h)" },
        { name: "rideTimeMinutes", type: "number", label: "Ride time (minutes)" },
        { name: "powerKw", type: "number", label: "Power (kW)" },
        { name: "maxRiderWeightKg", type: "number", label: "Maximum rider weight (kg)" },
      ],
    },
    {
      name: "featuredImage",
      type: "upload",
      relationTo: "media",
    },
    {
      name: "gallery",
      type: "relationship",
      relationTo: "media",
      hasMany: true,
    },
    {
      name: "whatsappMessage",
      type: "textarea",
      admin: { description: "Optional product-specific prefilled WhatsApp message." },
    },
    {
      name: "featured",
      type: "checkbox",
      defaultValue: true,
    },
  ],
};
