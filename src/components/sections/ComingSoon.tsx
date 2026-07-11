import { Sparkles, ArrowLeft } from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { Locale } from "@/i18n/config";

type ComingSoonProps = {
  title: string;
  description: string;
  dict: Dictionary;
  locale: Locale;
};

export default function ComingSoon({ title, description, dict, locale }: ComingSoonProps) {
  return (
    <section className="flex min-h-[80vh] items-center bg-navy-950 py-32">
      <Container className="flex flex-col items-center text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-gold-400/30 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">
          <Sparkles size={14} aria-hidden="true" />
          {dict.comingSoon.badge}
        </span>
        <h1 className="mt-7 font-heading text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          {title}
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{description}</p>
        <Button href={`/${locale}#home`} variant="secondary" size="lg" className="mt-10">
          <ArrowLeft size={18} className="rtl:rotate-180" aria-hidden="true" />
          {dict.comingSoon.backHome}
        </Button>
      </Container>
    </section>
  );
}
