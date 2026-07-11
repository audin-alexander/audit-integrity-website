import { Check } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { serviceGroupIcons } from "@/lib/data";
import type { Dictionary } from "@/i18n/dictionaries/en";

type ServicesProps = {
  dict: Dictionary;
};

export default function Services({ dict }: ServicesProps) {
  return (
    <section id="services" className="bg-navy-950 py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow={dict.services.eyebrow}
          title={dict.services.title}
          description={dict.services.description}
          tone="light"
        />

        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {dict.services.groups.map((group, index) => {
            const Icon = serviceGroupIcons[group.key];
            return (
              <Reveal
                key={group.key}
                delay={(index % 2) * 120}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-navy-800 p-8 transition-all duration-300 hover:-translate-y-1 hover:border-gold-400/30 hover:shadow-xl hover:shadow-black/20 sm:p-10"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-gold-500/40 text-gold-400">
                  <Icon size={24} aria-hidden="true" />
                </div>
                <h3 className="mt-6 font-heading text-2xl font-semibold text-white">{group.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{group.description}</p>

                <ul className="mt-6 flex flex-col gap-3 border-t border-white/[0.08] pt-6">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm text-white/85">
                      <Check size={15} className="shrink-0 text-gold-500" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
