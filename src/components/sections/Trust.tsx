import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { trustIcons } from "@/lib/data";
import type { Dictionary } from "@/i18n/dictionaries/en";

type TrustProps = {
  dict: Dictionary;
};

export default function Trust({ dict }: TrustProps) {
  return (
    <section className="border-y border-white/[0.08] bg-navy-900 py-10">
      <Container>
        <Reveal>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 sm:justify-between">
            {dict.trust.items.map((item) => {
              const Icon = trustIcons[item.key];
              return (
                <div key={item.key} className="flex items-center gap-2.5 text-muted">
                  <Icon size={18} className="text-gold-500" aria-hidden="true" />
                  <span className="text-sm font-medium tracking-wide">{item.label}</span>
                </div>
              );
            })}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
