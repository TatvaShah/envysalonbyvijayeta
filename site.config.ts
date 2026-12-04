import type { SiteConfig } from "@/lib/types";

// Envy Salon by Vijayeta (Envy Beauty Salon & Spa), North York.
// Sources for every fact: envysalonandspa.ca (services, packages, hours, address, phone, email, booking link,
// socials), public Google reviews as shown on Birdeye, Wanderboat and Professionelle, and the salon's own photos and reels.
// The custom page in components/envy reads from this file. No invented facts.

export const BOOKING_URL = "https://envybeautysalon.setmore.com/";
export const PHONE_DISPLAY = "416 740 5231";
export const PHONE_TEL = "+14167405231";
export const MAPS_URL = "https://maps.google.com/?q=Envy+Beauty+Salon+%26+Spa,+2397+Finch+Ave+W,+North+York,+ON+M9M+2X1";

export const site: SiteConfig = {
  name: "Envy Salon by Vijayeta",
  shortName: "Envy",
  tagline: "Balayage, colour transformations and precision cuts by Vijayeta at Envy Beauty Salon & Spa, North York.",
  category: "Hair salon and spa",
  schemaType: "HairSalon",
  area: "North York, ON",
  siteUrl: "https://envysalonbyvijayeta.vercel.app",

  theme: {
    preset: "salon-luxe",
    colors: {
      bg: "#f4eee6",
      surface: "#fbf8f3",
      ink: "#1a1411",
      text: "#3a2f29",
      muted: "#76685e",
      accent: "#a0703f",
      accentInk: "#ffffff",
      soft: "#eadfd1",
      line: "#ddd0bf",
    },
  },
  motion: { enabled: true, smoothScroll: true, intensity: "subtle", pin: true },
  logo: "/images/logo.png",

  hero: {
    headline: "Lived in colour, sculpted by Vijayeta",
    subhead: "Balayage, colour transformations and precision cuts at Envy Beauty Salon & Spa on Finch Avenue West, North York.",
    images: [{ src: "/images/work-07.jpg", alt: "Long caramel balayage with soft face framing layers, finished at Envy" }],
  },

  instagram: { handle: "envysalonbyvijayeta" },

  order: {
    label: "Book",
    dmMessage: "Hi Vijayeta! I would like to book an appointment.\n\nService:\nPreferred day and time:\n",
    links: [{ label: "Book online", href: BOOKING_URL }],
    preferLinks: true,
  },

  contact: {
    title: "Visit",
    address: "2397 Finch Ave W, North York, ON M9M 2X1",
    hours: [
      { days: "Monday", time: "10:00 am to 7:30 pm" },
      { days: "Tuesday", time: "Closed" },
      { days: "Wednesday", time: "10:00 am to 7:30 pm" },
      { days: "Thursday", time: "10:00 am to 7:30 pm" },
      { days: "Friday", time: "10:00 am to 7:30 pm" },
      { days: "Saturday", time: "10:00 am to 7:30 pm" },
      { days: "Sunday", time: "11:00 am to 5:00 pm" },
    ],
    phone: "+1 416 740 5231",
    email: "envybeautysalon11@gmail.com",
    socials: [
      { label: "TikTok @balayage_by_vijayeta", href: "https://www.tiktok.com/@balayage_by_vijayeta" },
      { label: "Facebook", href: "https://www.facebook.com/envybeautysalonandspa" },
      { label: "Book online (Setmore)", href: BOOKING_URL },
    ],
  },

  seo: {
    title: "Envy Salon by Vijayeta | Balayage and Hair Colour in North York",
    description: "Balayage, colour transformations, cuts, hair spa, makeup, facials and waxing at Envy Beauty Salon & Spa, 2397 Finch Ave W, North York. Book online.",
    keywords: ["balayage North York", "hair colour North York", "hair salon Finch Ave W", "Envy Beauty Salon & Spa", "Vijayeta hair stylist"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
