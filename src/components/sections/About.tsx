import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Logo from "@/components/ui/Logo";
import { aboutValueIcons } from "@/lib/data";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { Locale } from "@/i18n/config";

type AboutProps = {
  dict: Dictionary;
  locale: Locale;
};

export default function About({ dict, locale }: AboutProps) {
  return (
    <section id="about" className="bg-white py-24 sm:py-32">
      <Container>
        <Reveal className="mx-auto mb-14 flex justify-center">
          <Logo locale={locale} size="about" />
        </Reveal>

        <SectionHeading
          eyebrow={dict.about.eyebrow}
          title={dict.about.title}
          description={dict.about.description}
        />

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {dict.about.values.map((value, index) => {
            const Icon = aboutValueIcons[value.key];
            return (
              <Reveal
                key={value.key}
                delay={index * 120}
                className="group relative overflow-hidden rounded-2xl border border-navy-950/10 bg-white p-8 shadow-sm transition-all duration-300 before:absolute before:inset-x-0 before:top-0 before:h-0.5 before:origin-left before:scale-x-0 before:bg-gold-500 before:transition-transform before:duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy-950/10 hover:before:scale-x-100"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-950 text-gold-400 transition-colors duration-300 group-hover:bg-gold-500 group-hover:text-navy-950">
                  <Icon size={22} aria-hidden="true" />
                </div>
                <h3 className="mt-6 font-heading text-xl font-semibold text-navy-950">
                  {value.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-navy-700/75">{value.description}</p>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
