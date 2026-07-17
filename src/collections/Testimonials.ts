import type { CollectionConfig } from "payload";

export const Testimonials: CollectionConfig = {
  slug: "testimonials",
  admin: {
    group: "Content",
    useAsTitle: "name",
    defaultColumns: ["name", "approved", "placeholder", "updatedAt"],
  },
  access: {
    read: ({ req }) =>
      req.user
        ? true
        : {
            and: [
              { approved: { equals: true } },
              { placeholder: { equals: false } },
            ],
          },
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    { name: "quote", type: "textarea", required: true },
    { name: "name", type: "text", required: true },
    { name: "detail", type: "text", label: "Role, location or board" },
    {
      name: "photo",
      type: "upload",
      relationTo: "media",
    },
    {
      name: "approved",
      type: "checkbox",
      defaultValue: false,
      admin: { description: "Publish only after the customer has approved this testimonial." },
    },
    {
      name: "placeholder",
      type: "checkbox",
      defaultValue: true,
      admin: { description: "Placeholder entries must never be presented as real customer claims." },
    },
  ],
};
