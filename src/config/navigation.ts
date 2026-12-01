import type { Dictionary } from "@/i18n/dictionaries/en";

export type NavKey = keyof Pick<Dictionary["nav"], "work" | "about" | "lab" | "writing" | "achievements" | "contact">;

export interface NavItem {
  key: NavKey;
  /** Locale-independent path; localised with localizePath(). */
  path: string;
}

export const primaryNav: NavItem[] = [
  { key: "work", path: "/work" },
  { key: "about", path: "/about" },
  { key: "lab", path: "/lab" },
  { key: "writing", path: "/writing" },
  { key: "achievements", path: "/awards" },
  { key: "contact", path: "/contact" },
];
