import type { Milestone } from "@/types/content";

/**
 * Verified milestones only (competitions, releases, certificates…), each with
 * a real date. The home page hides the milestones section while this is empty.
 * See CONTENT_TODO.md.
 */
export const milestones: (Milestone & { category?: Milestone["title"] })[] = [
  {
    date: "2026-11",
    title: {
      en: "First Place — Medical Track",
      uz: "1-o‘rin — Tibbiyot yo‘nalishi",
    },
    detail: {
      en: "Nauka 0+ International Science Festival 2026 · Bloodchain",
      uz: "НАУКА 0+ xalqaro fan festivali 2026 · Bloodchain",
    },
    category: { en: "Science festivals", uz: "Ilmiy festivallar" },
    href: "/awards/nauka-0-bloodchain",
  },
  {
    date: "2026-03",
    title: {
      en: "National Top 10 — Ixtirochilikka qadam",
      uz: "Respublika kuchli o‘ntaligi — Ixtirochilikka qadam",
    },
    detail: {
      en: "Bloodchain · UZS 61,800,000 in project funding",
      uz: "Bloodchain · loyiha uchun 61 800 000 so‘m",
    },
    category: { en: "Invention competitions", uz: "Ixtirochilik tanlovlari" },
    href: "/awards/ixtirochilikka-qadam-bloodchain",
  },
];
