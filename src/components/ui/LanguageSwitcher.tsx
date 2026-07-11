"use client";

import { usePathname, useRouter } from "next/navigation";
import { locales, type Locale } from "@/i18n/config";

const LOCALE_LABELS: Record<Locale, string> = {
  en: "English",
  ar: "العربية",
};

function persistLocaleCookie(locale: Locale) {
  document.cookie = `NEXT_LOCALE=${locale}; path=/; max-age=31536000`;
}

type LanguageSwitcherProps = {
  locale: Locale;
  tone?: "dark" | "light";
  className?: string;
};

export default function LanguageSwitcher({
  locale,
  tone = "light",
  className = "",
}: LanguageSwitcherProps) {
  const pathname = usePathname();
  const router = useRouter();

  function switchTo(target: Locale) {
    if (target === locale) return;
    const rest = pathname.replace(/^\/(en|ar)/, "");
    persistLocaleCookie(target);
    router.push(`/${target}${rest}`);
  }

  const inactiveColor = tone === "light" ? "text-white/60" : "text-navy-900/50";
  const activeColor = tone === "light" ? "text-white" : "text-navy-950";
  const dividerColor = tone === "light" ? "text-white/30" : "text-navy-900/25";

  return (
    <div className={`flex items-center gap-1.5 text-sm font-medium ${className}`} aria-label="Language">
      {locales.map((code, index) => (
        <span key={code} className="flex items-center gap-1.5">
          {index > 0 ? <span className={dividerColor}>|</span> : null}
          <button
            type="button"
            onClick={() => switchTo(code)}
            aria-current={locale === code}
            className={`rounded-md px-1 py-0.5 transition-colors duration-200 hover:text-gold-400 ${
              locale === code ? `${activeColor} font-semibold` : inactiveColor
            }`}
          >
            {LOCALE_LABELS[code]}
          </button>
        </span>
      ))}
    </div>
  );
}
