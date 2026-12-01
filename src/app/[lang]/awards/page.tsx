import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { milestones } from "@/content/milestones";
import { LocaleLink } from "@/features/site/locale-link";
import { PageHeader } from "@/features/site/page-header";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/seo";

const introductions = {
  en: "Awards and recognition for my projects.",
  uz: "Loyihalarim bilan erishgan yutuqlar.",
};

export async function generateMetadata({ params }: PageProps<"/[lang]/awards">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return pageMetadata({
    locale: lang,
    path: "/awards",
    title: dict.nav.achievements,
    description: introductions[lang],
    siteName: dict.meta.siteName,
  });
}

export default async function AwardsPage({ params }: PageProps<"/[lang]/awards">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const awardsByCategory = new Map<string, { href: string; item: (typeof milestones)[number] }[]>();

  for (const item of milestones) {
    if (!item.href || !item.category) continue;
    const category = item.category[lang];
    const group = awardsByCategory.get(category) ?? [];
    group.push({ href: item.href, item });
    awardsByCategory.set(category, group);
  }

  return (
    <>
      <PageHeader label={dict.nav.achievements} title={introductions[lang]} />
      <Section spacing="tight">
        <Container className="flex flex-col gap-8">
          {[...awardsByCategory].map(([category, awards]) => (
            <div key={category} className="flex flex-col gap-4">
              <h2 className="text-heading font-semibold text-ink">{category}</h2>
              <ul className="flex flex-col gap-4">
                {awards.map(({ href, item }) => (
                  <li key={href} className="rounded-lg border border-line p-6 lg:p-8">
                    <time dateTime={item.date} className="text-label text-ink-3">{item.date}</time>
                    <h3 className="text-heading mt-2 font-semibold text-ink">
                      <LocaleLink locale={lang} href={href} className="hover:underline">
                        {item.title[lang]}
                      </LocaleLink>
                    </h3>
                    {item.detail && <p className="mt-2 text-ink-2">{item.detail[lang]}</p>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Container>
      </Section>
    </>
  );
}
