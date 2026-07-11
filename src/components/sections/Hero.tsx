import { ArrowRight } from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import HeroBackground from "./HeroBackground";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { Locale } from "@/i18n/config";

type HeroProps = {
  dict: Dictionary;
  locale: Locale;
};

export default function Hero({ dict, locale }: HeroProps) {
  return (
    <section
      id="home"
      className="relative flex min-h-[88vh] items-center overflow-hidden pt-36 pb-24"
    >
      <HeroBackground />

      <Container className="relative">
        <div className="max-w-3xl">
          <Reveal>
            <h1 className="font-heading text-4xl font-semibold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-6xl">
              {dict.hero.headline}
            </h1>
          </Reveal>

          <Reveal delay={120}>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted">
              {dict.hero.subheadline}
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Button href={`/${locale}#services`} size="lg">
                {dict.hero.primaryCta}
                <ArrowRight size={18} className="rtl:rotate-180" aria-hidden="true" />
              </Button>
              <Button href={`/${locale}#contact`} variant="secondary" size="lg">
                {dict.hero.secondaryCta}
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
