export type ProjectCategory =
  | "Game Asset"
  | "Environment"
  | "Prop"
  | "Character"
  | "Material"
  | "Vehicle"
  | "Weapon";

export interface PortfolioProject {
  id: string;
  /** URL-friendly unique identifier. */
  slug: string;
  title: string;
  category: ProjectCategory;
  description: string;
  /** Cover image path (local, under /public). */
  coverImage: string;
  /** Project image paths (local, under /public). Displayed in order. */
  images: string[];
  /** Software/tools used. */
  software: string[];
  /** Optional year of creation. */
  year?: number;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface SocialLink {
  label: string;
  url: string;
}

