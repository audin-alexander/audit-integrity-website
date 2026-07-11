"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import Logo from "@/components/ui/Logo";
import Button from "@/components/ui/Button";
import LanguageSwitcher from "@/components/ui/LanguageSwitcher";
import { useDictionary } from "@/i18n/DictionaryProvider";
import { navItems } from "@/i18n/nav";

export default function Header() {
  const { dict, locale } = useDictionary();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const linkHref = (item: (typeof navItems)[number]) =>
    item.kind === "anchor" ? `/${locale}#${item.target}` : `/${locale}/${item.target}`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        scrolled || menuOpen
          ? "border-gold-500/10 bg-navy-950/95 shadow-lg shadow-navy-950/20 backdrop-blur-md"
          : "border-transparent bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 sm:px-8 lg:px-10"
      >
        <Logo locale={locale} size="nav" />

        <ul className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <li key={item.key} className="flex items-center gap-1.5">
              <Link
                href={linkHref(item)}
                className="text-sm font-medium text-white/85 transition-colors duration-200 hover:text-gold-300"
              >
                {dict.nav[item.key]}
              </Link>
              {item.kind === "page" ? (
                <span className="rounded-full border border-gold-400/30 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-gold-300">
                  {dict.nav.comingSoon}
                </span>
              ) : null}
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-5 lg:flex">
          <LanguageSwitcher locale={locale} tone="light" />
          <Button href={`/${locale}#contact`} size="md">
            {dict.nav.cta}
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-md p-2 text-white lg:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? dict.nav.closeMenu : dict.nav.openMenu}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      <div
        id="mobile-menu"
        inert={!menuOpen}
        className={`grid lg:hidden transition-[grid-template-rows] duration-300 ease-out ${
          menuOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <ul className="flex flex-col gap-1 border-t border-white/10 px-6 py-6">
            {navItems.map((item) => (
              <li key={item.key}>
                <Link
                  href={linkHref(item)}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2 rounded-md px-2 py-3 text-base font-medium text-white/90 transition-colors hover:bg-white/5 hover:text-gold-300"
                >
                  {dict.nav[item.key]}
                  {item.kind === "page" ? (
                    <span className="rounded-full border border-gold-400/30 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-gold-300">
                      {dict.nav.comingSoon}
                    </span>
                  ) : null}
                </Link>
              </li>
            ))}
            <li className="flex items-center justify-between px-2 pt-3">
              <LanguageSwitcher locale={locale} tone="light" />
            </li>
            <li className="pt-3">
              <Button href={`/${locale}#contact`} className="w-full" onClick={() => setMenuOpen(false)}>
                {dict.nav.cta}
              </Button>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
