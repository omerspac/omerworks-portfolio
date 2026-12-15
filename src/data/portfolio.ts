import type { PortfolioProject, SkillGroup } from "@/src/types/portfolio";

/**
 * Centralized portfolio content.
 *
 * All image paths reference actual local assets in /public/images/portfolio/.
 * Do not rename/move assets; update paths here if files are reorganized.
 *
 * Mapping (from public/images/portfolio inspection):
 * - "35-mannlicher-rifle" and "klappvisor-bascinet" are folders with multiple renders.
 * - The remaining top-level images are single-image projects (one render each).
 * - "c4 rendered.jpg" contains a space; the path is URL-encoded.
 */
export const projects: PortfolioProject[] = [
  {
    id: "p-train",
    slug: "train",
    title: "Locomotive",
    category: "Vehicle",
    description:
      "A 3D render of a train, focusing on large-scale hard-surface forms and a readable silhouette.",
    coverImage: "/images/portfolio/train.png",
    images: ["/images/portfolio/train.png"],
    software: ["3Ds Max", "Blender"],
  },
  {
    id: "p-35-mannlicher-rifle",
    slug: "35-mannlicher-rifle",
    title: "35 Mannlicher Rifle",
    category: "Weapon",
    description:
      "A 3D recreation of the historical Hungarian 35M (Mannlicher) bolt-action rifle, inspired by WWII-era firearms and its distinctive two-piece stock and bolt design. The project focuses on capturing the rifle's historical form, proportions, and mechanical details while translating its design into a detailed 3D model. Created with attention to shape, surface details, and overall presentation.",
    coverImage: "/images/portfolio/35-mannlicher-rifle/35-mannlicher-p.jpg",
    images: [
      "/images/portfolio/35-mannlicher-rifle/35-mannlicher-p.jpg",
      "/images/portfolio/35-mannlicher-rifle/35-mannlicher-l.jpg",
      "/images/portfolio/35-mannlicher-rifle/bullets-mag.jpg",
    ],
    software: ["3Ds Max", "Blender", "Photoshop"],
  },
  {
    id: "p-klappvisor-bascinet",
    slug: "klappvisor-bascinet",
    title: "Klappvisor Bascinet",
    category: "Prop",
    description:
      "A 3D recreation of a historical Klappvisor Bascinet helmet, inspired by medieval European armor and its distinctive hinged visor design. The project focuses on capturing the helmet's historical form, proportions, and structural details while translating its design into a detailed 3D model. Created with attention to shape, surface details, and overall presentation.",
    coverImage: "/images/portfolio/klappvisor-bascinet/klappvisor-bascinet-f.jpg",
    images: [
      "/images/portfolio/klappvisor-bascinet/klappvisor-bascinet-f.jpg",
      "/images/portfolio/klappvisor-bascinet/klappvisor-bascinet-p.jpg",
    ],
    software: ["3Ds Max", "Blender", "Photoshop"],
  },
  {
    id: "p-chamond-tank",
    slug: "chamond-tank",
    title: "St. Chamond Tank",
    category: "Vehicle",
    description:
      "A hard-surface 3D render of a Chamond tank, focusing on mechanical forms, silhouette, and a clean presentation. A transparent-background version of this artwork is also used as the homepage hero visual.",
    coverImage: "/images/portfolio/chamondTankrendered.jpg",
    images: ["/images/portfolio/chamondTankrendered.jpg"],
    software: ["3Ds Max", "Blender"],
  },
  {
    id: "p-mercedes",
    slug: "mercedes",
    title: "Mercedes 770K",
    category: "Vehicle",
    description:
      "A 3D vehicle render of a Mercedes 770K, built with attention to proportions, surface flow, and presentation.",
    coverImage: "/images/portfolio/mercedes.jpg",
    images: ["/images/portfolio/mercedes.jpg"],
    software: ["3Ds Max", "Blender"],
  },
  {
    id: "p-ford-daf-01y",
    slug: "ford-daf-01y",
    title: "Ford DAF 01Y",
    category: "Vehicle",
    description:
      "A 3D vehicle render of a Ford DAF 01Y, focusing on hard-surface detail and a clear studio presentation.",
    coverImage: "/images/portfolio/Ford-DAF-01Y.jpg",
    images: ["/images/portfolio/Ford-DAF-01Y.jpg"],
    software: ["3Ds Max", "Blender"],
  },
  {
    id: "p-rover",
    slug: "rover",
    title: "Rover",
    category: "Vehicle",
    description:
      "A 3D vehicle render of a Rover, highlighting form, structure, and clean material presentation.",
    coverImage: "/images/portfolio/rover.jpg",
    images: ["/images/portfolio/rover.jpg"],
    software: ["3Ds Max", "Blender"],
  },
  {
    id: "p-citreon",
    slug: "citreon",
    title: "Citreon Avant",
    category: "Vehicle",
    description:
      "A 3D vehicle render of a Citreon Avant, presented as a clean hard-surface study with attention to proportions and finish.",
    coverImage: "/images/portfolio/citreon.jpg",
    images: ["/images/portfolio/citreon.jpg"],
    software: ["3Ds Max", "Blender"],
  },
  {
    id: "p-c4",
    slug: "c4",
    title: "C4",
    category: "Game Asset",
    description:
      "A 3D render (C4) presented as a standalone asset study with an emphasis on clean modeling and presentation.",
    coverImage: "/images/portfolio/c4%20rendered.jpg",
    images: ["/images/portfolio/c4%20rendered.jpg"],
    software: ["3Ds Max", "Blender"],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Softwares",
    items: [
      "Autodesk 3ds Max",
      "Autodesk Maya",
      "Blender",
      "Adobe Photoshop",
      "Adobe Illustrator",
    ],
  },
  {
    title: "Technical Skills",
    items: [
      "High-Poly Modeling",
      "Low-Poly Modeling",
      "Texturing",
      "UV Mapping",
      "Game Asset Optimization",
    ],
  },
];
