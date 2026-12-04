import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { StudentActions } from "@/components/StudentActions";
import { useState } from "react";
import { GardenScene, type GardenSceneInteraction } from "@/components/garden/GardenScene";
import { useTranslation } from "@/lib/i18n/client";

const exampleAnswers = [
  ["sleep", "checkIn.steps.sleep.fields.duration.options.sevenToEight"],
  ["wake", "checkIn.steps.wake.fields.state.options.tired"],
  ["eat", "checkIn.steps.eat.fields.mealCount.options.two"],
  ["exercise", "checkIn.steps.exercise.fields.duration.options.tenToNineteen"],
  ["task", "checkIn.steps.task.fields.engagement.options.difficult"],
] as const;

function MondayAnswers() {
  const { t } = useTranslation();
  return (
    <dl className="divide-y divide-sage/20 text-sm leading-6">
      {exampleAnswers.map(([area, answer]) => (
        <div key={area} className="grid grid-cols-2 gap-3 py-2">
          <dt className="font-semibold text-ink">{t(`checkIn.steps.${area}.title`)}</dt>
          <dd className="text-muted">{t(answer)}</dd>
        </div>
      ))}
    </dl>
  );
}

function SweetExample() {
  const { t } = useTranslation();
  return (
    <section id="sweet-example" className="mt-8 scroll-mt-24" aria-labelledby="sweet-example-title">
      <h2 id="sweet-example-title" className="text-2xl font-bold text-ink">{t("home.showcase.title")}</h2>
      <p className="mt-2 text-sm leading-7 text-muted">{t("home.showcase.description")}</p>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <article className="card min-w-0">
          <h3 className="text-lg font-bold text-ink">{t("home.showcase.recordTitle")}</h3>
          <p className="my-4 border-l-2 border-sage/50 pl-3 leading-7 text-ink">{t("home.showcase.mondayThought")}</p>
          <MondayAnswers />
        </article>
        <article className="card min-w-0">
          <h3 className="text-lg font-bold text-ink">{t("home.showcase.returnTitle")}</h3>
          <p className="mt-2 text-sm leading-6 text-muted">{t("home.showcase.returnText")}</p>
          <figure className="relative mt-3 overflow-hidden rounded-2xl bg-mint">
            <Image src="/illustrations/garden/sprout-garden-preview.webp" alt={t("garden.scene.alt.sprout")}
              width={840} height={336} className="block h-auto w-full" />
            <figcaption className="absolute left-3 top-3 rounded-lg bg-paper/95 px-3 py-1.5 text-sm font-bold text-sage-dark">
              {t("home.showcase.daysRecorded")}
            </figcaption>
          </figure>
          <h4 className="mt-4 text-sm font-bold text-ink">{t("account.records.titles.own")}</h4>
          <details className="mt-2 rounded-xl border border-ink/10 bg-white/70">
            <summary className="cursor-pointer px-4 py-3 text-sm font-semibold text-sage-dark">{t("home.showcase.reopenMonday")}</summary>
            <div className="border-t border-ink/10 px-4 py-2"><MondayAnswers /></div>
          </details>
        </article>
      </div>
      <Link href="/referral#direct-support" className="mt-3 inline-block py-2 text-sm font-semibold text-sage-dark underline underline-offset-4">
        {t("home.showcase.supportLink")}
      </Link>
      <details className="mt-2 border-t border-sage/25">
        <summary className="w-fit cursor-pointer py-3 font-semibold text-sage-dark">{t("home.showcase.designTitle")}</summary>
        <p className="mt-2 text-sm leading-7 text-muted">{t("home.showcase.feedback")}</p>
        <p className="mt-2 text-sm leading-7 text-muted">{t("home.showcase.credit")}</p>
      </details>
    </section>
  );
}

export function GardenGuide() {
  const { t } = useTranslation();
  return (
    <section id="garden-guide" className="py-8" aria-labelledby="garden-guide-title">
      <h2 id="garden-guide-title" className="text-2xl font-bold text-ink">{t("gardenWelcome.guide")}</h2>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {(["record", "growth", "care", "layout", "privacy", "choice"] as const).map((key) => (
          <article key={key} className="card">
            <h3 className="text-lg font-bold text-ink">{t(`gardenWelcome.${key}.title`)}</h3>
            <p className="mt-2 max-w-prose text-base leading-7 text-muted">{t(`gardenWelcome.${key}.text`)}</p>
          </article>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap gap-4 text-sm font-semibold text-sage-dark underline underline-offset-4">
        <Link href="/privacy-safety">{t("gardenWelcome.privacyLink")}</Link>
        <Link href="/sweet-model">{t("gardenWelcome.modelLink")}</Link>
      </div>
    </section>
  );
}

export function GardenWelcome({ home = false, adult = false, children }: { home?: boolean; adult?: boolean; children?: ReactNode }) {
  const { t } = useTranslation();
  const [interaction, setInteraction] = useState<GardenSceneInteraction | null>(null);
  return (
    <div className="garden-page px-4 py-7 sm:px-8 sm:py-10 lg:px-12">
      <div className="container min-w-0">
        <h1 className="mt-3 text-3xl font-bold text-ink sm:text-5xl">{t("home.hero.title")}</h1>
        <p className="mt-4 max-w-3xl leading-8 text-muted">{t(home ? "home.hero.description" : "gardenWelcome.description")}</p>
        {home ? <div className="my-5 flex flex-wrap gap-3">
          <Link href="/for-young-people" className="button-primary">{t("home.audiences.teens.action")}</Link>
          <a href="#sweet-example" className="button-secondary">{t("home.showcase.action")}</a>
        </div> : <StudentActions adult={adult} recordHref="#garden-access" />}
        {children}
        <GardenScene stage="seed" statusText={t("gardenWelcome.preview")} selectedItems={{}} interaction={interaction}
          onExplore={(place) => setInteraction({ id: Date.now(), kind: place, message: t(`garden.explore.${place}.response`) })} />
        {home ? <SweetExample /> : null}
        <details className="mt-5">
          <summary className="w-fit cursor-pointer font-semibold text-sage-dark">{t("gardenWelcome.guide")}</summary>
          <GardenGuide />
        </details>
      </div>
    </div>
  );
}
