import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import ContactForm from "./ContactForm";
import { siteConfig } from "@/lib/constants";
import type { Dictionary } from "@/i18n/dictionaries/en";

type ContactProps = {
  dict: Dictionary;
};

export default function Contact({ dict }: ContactProps) {
  return (
    <section id="contact" className="bg-white py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow={dict.contact.eyebrow}
          title={dict.contact.title}
          description={dict.contact.description}
        />

        <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-5">
          <Reveal className="lg:col-span-3 rounded-2xl border border-navy-950/10 bg-white p-6 shadow-sm sm:p-10">
            <ContactForm dict={dict} />
          </Reveal>

          <Reveal delay={150} className="lg:col-span-2">
            <div className="flex h-full flex-col justify-between gap-8 rounded-2xl border border-white/[0.08] bg-navy-950 p-8 text-white sm:p-10">
              <div>
                <h3 className="font-heading text-xl font-semibold">{dict.contact.info.title}</h3>
                <ul className="mt-6 space-y-5">
                  <li className="flex items-start gap-3">
                    <Mail size={18} className="mt-0.5 shrink-0 text-gold-400" aria-hidden="true" />
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="text-sm text-white/85 transition-colors hover:text-gold-300"
                    >
                      {siteConfig.email}
                    </a>
                  </li>
                  <li className="flex items-start gap-3">
                    <Phone size={18} className="mt-0.5 shrink-0 text-gold-400" aria-hidden="true" />
                    <a
                      href={siteConfig.phoneHref}
                      className="text-sm text-white/85 transition-colors hover:text-gold-300"
                    >
                      {siteConfig.phoneDisplay}
                    </a>
                  </li>
                  <li className="flex items-start gap-3">
                    <MapPin size={18} className="mt-0.5 shrink-0 text-gold-400" aria-hidden="true" />
                    <span className="text-sm text-white/85">{dict.contact.info.location}</span>
                  </li>
                </ul>
              </div>

              <a
                href={siteConfig.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-400/40 hover:bg-white/10"
              >
                <MessageCircle size={18} className="text-gold-400" aria-hidden="true" />
                {dict.contact.info.whatsapp}
              </a>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
