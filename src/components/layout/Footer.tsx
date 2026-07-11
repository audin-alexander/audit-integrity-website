"use client";

import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import Logo from "@/components/ui/Logo";
import LinkedInIcon from "@/components/ui/LinkedInIcon";
import { useDictionary } from "@/i18n/DictionaryProvider";
import { navItems } from "@/i18n/nav";
import { siteConfig } from "@/lib/constants";

export default function Footer() {
  const { dict, locale } = useDictionary();
  const year = new Date().getFullYear();

  const linkHref = (item: (typeof navItems)[number]) =>
    item.kind === "anchor" ? `/${locale}#${item.target}` : `/${locale}/${item.target}`;

  return (
    <footer className="bg-navy-950 text-muted">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="flex flex-col gap-5 sm:col-span-2 lg:col-span-1">
          <Logo locale={locale} size="footer" />
          <p className="max-w-xs text-sm leading-relaxed text-muted/90">{dict.footer.description}</p>
          <a
            href={siteConfig.linkedinHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={dict.footer.linkedin}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 text-gold-400 transition-colors duration-300 hover:border-gold-400/50 hover:bg-white/5"
          >
            <LinkedInIcon size={16} />
          </a>
        </div>

        <nav aria-label={dict.footer.quickLinks}>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gold-300">
            {dict.footer.quickLinks}
          </h3>
          <ul className="flex flex-col gap-3">
            {navItems.map((item) => (
              <li key={item.key}>
                <Link
                  href={linkHref(item)}
                  className="text-sm text-muted/85 transition-colors hover:text-gold-300"
                >
                  {dict.nav[item.key]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={dict.footer.servicesTitle}>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gold-300">
            {dict.footer.servicesTitle}
          </h3>
          <ul className="flex flex-col gap-3">
            {dict.services.groups.map((group) => (
              <li key={group.key}>
                <Link
                  href={`/${locale}#services`}
                  className="text-sm text-muted/85 transition-colors hover:text-gold-300"
                >
                  {group.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gold-300">
            {dict.footer.contactTitle}
          </h3>
          <ul className="flex flex-col gap-3 text-sm text-muted/85">
            <li className="flex items-start gap-2.5">
              <Mail size={16} className="mt-0.5 shrink-0 text-gold-400" aria-hidden="true" />
              <a href={`mailto:${siteConfig.email}`} className="transition-colors hover:text-gold-300">
                {siteConfig.email}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <Phone size={16} className="mt-0.5 shrink-0 text-gold-400" aria-hidden="true" />
              <a href={siteConfig.phoneHref} className="transition-colors hover:text-gold-300">
                {siteConfig.phoneDisplay}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin size={16} className="mt-0.5 shrink-0 text-gold-400" aria-hidden="true" />
              <span>{dict.contact.info.location}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/[0.08]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 text-xs text-muted/70 sm:flex-row lg:px-8">
          <p>
            &copy; {year} {siteConfig.name}. {dict.footer.rightsReserved}
          </p>
          <div className="flex items-center gap-6">
            <Link href={`/${locale}/privacy-policy`} className="transition-colors hover:text-gold-300">
              {dict.footer.privacyPolicy}
            </Link>
            <Link href={`/${locale}/terms-of-use`} className="transition-colors hover:text-gold-300">
              {dict.footer.termsOfUse}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
