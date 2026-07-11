import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { whyUsIcons } from "@/lib/data";
import type { Dictionary } from "@/i18n/dictionaries/en";

type WhyUsProps = {
  dict: Dictionary;
};

export default function WhyUs({ dict }: WhyUsProps) {
  return (
    <section id="why-us" className="bg-navy-900 py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow={dict.whyUs.eyebrow} title={dict.whyUs.title} tone="light" />

        <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {dict.whyUs.items.map((item, index) => {
            const Icon = whyUsIcons[item.key];
            return (
              <Reveal key={item.key} delay={(index % 3) * 100} className="group flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold-500/30 text-gold-400 transition-colors duration-300 group-hover:border-gold-500/60">
                  <Icon size={20} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-semibold text-white">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
