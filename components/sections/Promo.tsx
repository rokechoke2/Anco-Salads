"use client";

import Image from "next/image";
import { siteConfig } from "@/config/site.config";
import { useLanguage } from "@/hooks/useLanguage";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { LeafIcon } from "@/components/ui/icons";

const { promo } = siteConfig;

export function Promo() {
  const { t } = useLanguage();

  return (
    <Section id="promo" className="bg-background">
      <Reveal>
        <SectionHeading
          eyebrow={promo.eyebrow}
          title={promo.title}
          subtitle={promo.subtitle}
        />
      </Reveal>

      <div className="mt-12 flex flex-col gap-12 md:mt-16 md:gap-20">
        {promo.items.map((item, index) => {
          const imageFirst = index % 2 === 0;

          return (
            <Reveal
              key={item.image}
              delay={0.05}
              className="grid items-center gap-8 md:grid-cols-2 md:gap-12"
            >
              <div
                className={`relative mx-auto w-full max-w-md ${
                  imageFirst ? "md:order-first" : "md:order-last"
                }`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] border-[6px] border-white shadow-lg">
                  <Image
                    src={item.image}
                    alt={t(item.title)}
                    fill
                    sizes="(max-width: 768px) 88vw, 460px"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className={imageFirst ? "" : "md:order-first"}>
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent text-primary">
                  <LeafIcon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-heading text-2xl font-semibold tracking-tight text-primary md:text-3xl">
                  {t(item.title)}
                </h3>
                <p className="mt-4 max-w-md text-base leading-relaxed text-foreground/70 md:text-lg">
                  {t(item.body)}
                </p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
