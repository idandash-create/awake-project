export type Product = {
  name: string;
  eyebrow: string;
  description: string;
  price: string;
  speed: string;
  rideTime: string;
  power: string;
  riderWeight: string;
  accent: string;
  availability?: string;
  whatsappMessage?: string;
  image?: {
    url: string;
    alt: string;
  };
};

export const products: Product[] = [
  {
    name: "BOARD MODEL 01",
    eyebrow: "PRODUCT PLACEHOLDER",
    description:
      "Add the official model name, specifications, price and product photography from the Payload dashboard.",
    price: "PRICE TO BE ADDED",
    speed: "— KM/H",
    rideTime: "— MIN",
    power: "— KW",
    riderWeight: "100–110 KG",
    accent: "#21f4d6",
    availability: "Ask for availability",
  },
  {
    name: "BOARD MODEL 02",
    eyebrow: "PRODUCT PLACEHOLDER",
    description:
      "Use this slot for a second board, battery package or featured configuration when content is ready.",
    price: "PRICE TO BE ADDED",
    speed: "— KM/H",
    rideTime: "— MIN",
    power: "— KW",
    riderWeight: "100–110 KG",
    accent: "#ff5b2e",
    availability: "Ask for availability",
  },
  {
    name: "BOARD MODEL 03",
    eyebrow: "PRODUCT PLACEHOLDER",
    description:
      "All product content remains editable without touching code, including availability and WhatsApp messaging.",
    price: "PRICE TO BE ADDED",
    speed: "— KM/H",
    rideTime: "— MIN",
    power: "— KW",
    riderWeight: "100–110 KG",
    accent: "#c7ff35",
    availability: "Ask for availability",
  },
];

export const testimonials = [
  {
    quote:
      "Sample testimonial copy. Replace this entry with an approved customer review before publishing the website.",
    name: "SAMPLE CUSTOMER",
    detail: "PLACEHOLDER — NOT A REAL REVIEW",
  },
  {
    quote:
      "Sample service testimonial. Add the rider’s real words, location and publishing consent in the dashboard.",
    name: "SAMPLE RIDER",
    detail: "PLACEHOLDER — NOT A REAL REVIEW",
  },
];
