"use client";

import Image from "next/image";
import { siteConfig } from "@/config/site.config";
import { useLanguage } from "@/hooks/useLanguage";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { Reveal } from "@/components/ui/Reveal";
import { LeafIcon } from "@/components/ui/icons";

const { hero } = siteConfig;

export function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="hero"
      className="relative scroll-mt-16 overflow-hidden bg-accent"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-secondary/20 blur-3xl"
      />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 px-6 py-16 md:grid-cols-[1.05fr_0.95fr] md:px-8 md:py-24">
        <Reveal>
          {hero.eyebrow && (
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wide text-brown shadow-sm">
              <LeafIcon className="h-3.5 w-3.5" />
              {t(hero.eyebrow)}
            </span>
          )}
          <h1 className="mt-5 font-heading text-4xl font-semibold leading-[1.05] tracking-tight text-primary md:text-6xl">
            {t(hero.title)}
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-foreground/70 md:text-lg">
            {t(hero.subtitle)}
          </p>
          <div className="mt-8">
            <WhatsAppButton label={t(hero.ctaText)} />
          </div>
        </Reveal>

        {hero.backgroundImage && (
          <Reveal delay={0.1} className="relative mx-auto w-full max-w-md">
            <div className="relative aspect-square w-full overflow-hidden rounded-[2rem] border-[6px] border-white shadow-xl">
              <Image
                src={hero.backgroundImage}
                alt={t(hero.title)}
                fill
                priority
                sizes="(max-width: 768px) 88vw, 460px"
                className="object-cover"
              />
            </div>
            <span
              aria-hidden
              className="absolute -bottom-5 -left-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary shadow-lg"
            >
              <LeafIcon className="h-8 w-8 text-white" />
            </span>
          </Reveal>
        )}
      </div>
    </section>
  );
}
