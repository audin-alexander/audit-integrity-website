import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { industryIcons } from "@/lib/data";
import type { Dictionary } from "@/i18n/dictionaries/en";

type IndustriesProps = {
  dict: Dictionary;
};

export default function Industries({ dict }: IndustriesProps) {
  return (
    <section id="industries" className="bg-white py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow={dict.industries.eyebrow}
          title={dict.industries.title}
          description={dict.industries.description}
        />

        <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {dict.industries.items.map((industry, index) => {
            const Icon = industryIcons[industry.key];
            return (
              <Reveal
                key={industry.key}
                delay={(index % 5) * 80}
                className="group flex flex-col items-center gap-3 rounded-2xl border border-navy-950/10 bg-white px-4 py-8 text-center transition-all duration-300 hover:-translate-y-1 hover:border-gold-400/40 hover:shadow-lg hover:shadow-navy-950/5"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-navy-950 text-gold-400 transition-all duration-300 group-hover:scale-105 group-hover:bg-gold-500 group-hover:text-navy-950">
                  <Icon size={20} aria-hidden="true" />
                </div>
                <span className="text-sm font-medium text-navy-950">{industry.label}</span>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
