import { ArrowRight } from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { Locale } from "@/i18n/config";

type CTAProps = {
  dict: Dictionary;
  locale: Locale;
};

export default function CTA({ dict, locale }: CTAProps) {
  return (
    <section className="relative overflow-hidden bg-navy-950 py-20 sm:py-24">
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        aria-hidden="true"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 30%, var(--color-gold-500) 0%, transparent 35%)",
        }}
      />

      <Container className="relative">
        <Reveal className="flex flex-col items-center gap-6 text-center">
          <h2 className="max-w-2xl font-heading text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {dict.cta.title}
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {dict.cta.description}
          </p>
          <Button href={`/${locale}#contact`} size="lg" className="mt-2">
            {dict.cta.button}
            <ArrowRight size={18} className="rtl:rotate-180" aria-hidden="true" />
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
