import type { SocialLink } from "@/src/types/portfolio";

export const siteConfig = {
  name: "OmerWorks",
  title: "3D Artist / Game Asset Artist",
  description:
    "Portfolio of a 3D artist specializing in game-ready assets, environments, and props.",
  /** TODO: Replace with your real contact email address. */
  email: "omerspac@gmail.com",
  /** Short intro used in the hero section. */
  tagline:
    "I create detailed 3D models, game-ready assets, and polished visual presentations — bringing ideas to life with a focus on form, materials, and storytelling.",
  location: "Pakistan",
  logo: {
    src: "/images/branding/omerworks-logo.png",
    alt: "OmerWorks logo",
    width: 2092,
    height: 2326,
  },
  /**
   * Featured artwork shown in the home/hero section.
   * Set to a local path under /public/images (e.g. "/images/hero/my-render.webp").
   * If no artwork is available, set `src` to "" to show the fallback placeholder.
   */
  heroImage: {
    src: "/images/hero/chamondTank-nobg.webp",
    alt: "Chamond tank 3D render",
    width: 1920,
    height: 1080,
  },
  /**
   * Supporting image for the About section.
   * Use a local path under /public/images. Set `src` to "" to hide the image.
   */
  aboutImage: {
    src: "/images/branding/omerworks-logo.png",
    alt: "OmerWorks logo",
    width: 2092,
    height: 2326,
  },
  /** TODO: Replace with your real profile/contact details. */
  contact: {
    artstationLabel: "ArtStation",
    artstationUrl: "https://www.artstation.com/omerworks",
    discordLabel: "Discord",
    discordHandle: "OmerWorks",
    discordUrl: "https://discord.com/users/959324948839669780",
    fiverrLabel: "Fiverr",
    fiverrUrl: "https://www.fiverr.com/omerspac",
  },
} as const;

export const socialLinks: SocialLink[] = [
  { label: "ArtStation", url: "https://www.artstation.com/omerworks" },
  { label: "Fiverr", url: "https://www.fiverr.com/omerspac" },
  { label: "Discord", url: "https://discord.com/users/959324948839669780" },
  // { label: "LinkedIn", url: "https://www.linkedin.com/" },
];
