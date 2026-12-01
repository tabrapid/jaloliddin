import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import { awardPath, copy, photos, sources } from "@/features/awards/ixtirochilikka-qadam";
import { MediaFrame } from "@/features/portfolio/media-frame";
import { SystemIllustration } from "@/features/portfolio/system-illustration";
import { LocaleLink } from "@/features/site/locale-link";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getProject } from "@/lib/projects";
import { pageMetadata } from "@/lib/seo";

type AwardPageProps = PageProps<"/[lang]/awards/ixtirochilikka-qadam-bloodchain">;

export async function generateMetadata({ params }: AwardPageProps): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return pageMetadata({
    locale: lang,
    path: awardPath,
    title: copy[lang].title,
    description: copy[lang].intro,
    siteName: dict.meta.siteName,
    type: "article",
  });
}

export default async function InventionAwardPage({ params }: AwardPageProps) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const text = copy[lang];
  const dict = await getDictionary(lang);
  const project = getProject("bloodchain", lang);
  if (!project) notFound();

  return (
    <article className="mx-auto w-full max-w-6xl px-5 pb-24 pt-16 sm:px-8 sm:pt-24">
      <LocaleLink locale={lang} href="/awards" className="mb-6 inline-block text-ink-2 hover:underline">
        ← {dict.nav.achievements}
      </LocaleLink>
      <header className="relative overflow-hidden rounded-[2rem] border border-line bg-surface p-7 sm:p-12">
        <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-24 size-80 rounded-full bg-amber-400/15 blur-3xl" />
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-ink-2">{text.eyebrow}</p>
        <p className="mt-7 inline-flex rounded-full border border-amber-400/40 px-3 py-1.5 text-xs font-medium text-amber-300">
          {text.result}
        </p>
        <h1 className="mt-5 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">{text.title}</h1>
        <p className="mt-8 max-w-3xl leading-8 text-ink-2">{text.intro}</p>
      </header>

      <section className="mt-14" aria-labelledby="invention-competition">
        <h2 id="invention-competition" className="text-2xl font-semibold">{text.event}</h2>
        <p className="mt-4 max-w-3xl leading-8 text-ink-2">{text.eventBody}</p>
        <ul className="mt-6 grid gap-4 sm:grid-cols-3">
          {text.stats.map(([number, label]) => (
            <li key={number} className="rounded-lg border border-line bg-surface p-5">
              <span className="block text-2xl font-semibold">{number}</span>
              <span className="mt-2 block text-ink-2">{label}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12 border-t border-line pt-12" aria-labelledby="invention-stages">
        <h2 id="invention-stages" className="text-2xl font-semibold">{text.selection}</h2>
        <ol className="mt-6 max-w-3xl space-y-6 border-l border-line pl-5">
          {text.stages.map(([stage, detail]) => (
            <li key={stage}>
              <h3 className="text-lg font-semibold">{stage}</h3>
              <p className="mt-2 leading-7 text-ink-2">{detail}</p>
            </li>
          ))}
        </ol>
        <h3 className="mt-8 text-lg font-semibold">{text.results}</h3>
        <p className="mt-2 max-w-3xl leading-7 text-ink-2">{text.resultsBody}</p>
        <h3 className="mt-8 text-lg font-semibold">{text.organisers}</h3>
        <p className="mt-2 max-w-3xl leading-7 text-ink-2">{text.organisersBody}</p>
      </section>

      <section className="mt-12 border-t border-line pt-12" aria-labelledby="invention-photos">
        <h2 id="invention-photos" className="text-2xl font-semibold">{text.gallery}</h2>
        <div className="mt-6 grid items-start gap-5 md:grid-cols-2">
          {photos.map(({ file, width, height, [lang]: caption }, index) => {
            const src = `/images/awards/ixtirochilikka-qadam-2026/${file}`;
            return (
              <figure key={file} className={`overflow-hidden rounded-lg border border-line bg-surface ${index === 0 ? "md:col-span-2" : ""}`}>
                <a href={src} className="block focus-visible:outline-2 focus-visible:outline-offset-[-2px]">
                  <Image src={src} alt={caption} width={width} height={height} sizes={index === 0 ? "(min-width: 1152px) 1088px, 95vw" : "(min-width: 768px) 50vw, 95vw"} className="h-auto w-full" />
                </a>
                <figcaption className="px-4 py-3 text-sm text-ink-2">{caption}</figcaption>
              </figure>
            );
          })}
        </div>
      </section>

      <section className="mt-12 border-t border-line pt-12" aria-labelledby="invention-project">
        <h2 id="invention-project" className="text-2xl font-semibold">{text.project}</h2>
        <p className="mt-4 max-w-3xl leading-8 text-ink-2">{text.projectBody}</p>
        <p className="mt-4 max-w-3xl leading-8 text-ink-2">{project.problem}</p>
        <p className="mt-4 max-w-3xl leading-8 text-ink-2">{project.approach}</p>
        <h3 className="mt-8 text-lg font-semibold">{text.scope}</h3>
        <ul className="mt-4 max-w-3xl list-disc space-y-2 pl-5 text-ink-2">
          {project.scope.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <h3 className="mt-8 text-lg font-semibold">{text.architecture}</h3>
        <p className="mt-2 max-w-3xl leading-7 text-ink-2">{project.architecture.summary}</p>
        {project.media.kind === "diagram" && (
          <div className="mt-6">
            <MediaFrame label={dict.project.illustrationLabel} caption={project.media.caption} ratio="16/10">
              <SystemIllustration project={project} tierLabels={dict.project.diagram} />
            </MediaFrame>
          </div>
        )}
        <h3 className="mt-8 text-lg font-semibold">{text.workflows}</h3>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {project.workflows.map(({ id, title, steps }) => (
            <div key={id} className="rounded-lg border border-line bg-surface p-6">
              <h4 className="font-semibold">{title}</h4>
              <ol className="mt-4 list-decimal space-y-2 pl-5 text-ink-2">
                {steps.map((step) => <li key={step}>{step}</li>)}
              </ol>
            </div>
          ))}
        </div>
        <LocaleLink locale={lang} href="/work/bloodchain" className="mt-6 inline-flex rounded-full border border-line-strong px-5 py-3 text-sm font-medium transition hover:bg-surface">
          {text.projectLink} ↗
        </LocaleLink>
      </section>

      <section className="mt-12 border-t border-line pt-12" aria-labelledby="invention-sources">
        <h2 id="invention-sources" className="text-2xl font-semibold">{text.sources}</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-ink-2">
          {sources.map(({ href, [lang]: label }) => (
            <li key={href}><a href={href} className="underline underline-offset-4 hover:text-ink">{label}</a></li>
          ))}
        </ul>
      </section>
    </article>
  );
}
