import type { GlobalConfig } from "payload";

export const SiteSettings: GlobalConfig = {
  slug: "site-settings",
  admin: { group: "Settings" },
  access: {
    read: () => true,
    update: ({ req }) => Boolean(req.user),
  },
  fields: [
    {
      name: "siteTitle",
      type: "text",
      defaultValue: "Awake Boards Egypt",
      required: true,
    },
    {
      name: "headline",
      type: "text",
      defaultValue: "Ride the future of water",
      required: true,
    },
    {
      name: "whatsappNumber",
      type: "text",
      defaultValue: "+201270057131",
      required: true,
    },
    {
      name: "salesEmail",
      type: "email",
      defaultValue: "sales@awakeboardsegypt.com",
      required: true,
    },
    {
      name: "about",
      type: "textarea",
      defaultValue:
        "Awake was founded in Scandinavia. We are the official provider in Egypt, offering boards, batteries, spare parts and specialist electronic-board service.",
    },
    {
      name: "gallery",
      type: "relationship",
      relationTo: "media",
      hasMany: true,
      admin: {
        description: "Choose up to five images or videos for the homepage gallery.",
      },
    },
    {
      name: "safetyNotice",
      type: "textarea",
      defaultValue:
        "Model-specific rider guidance is approximately 100–110 kg. Final safety and liability terms are pending approval.",
    },
  ],
};
