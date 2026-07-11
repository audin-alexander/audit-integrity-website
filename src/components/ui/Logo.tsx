import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/constants";
import type { Locale } from "@/i18n/config";

type LogoProps = {
  locale: Locale;
  size?: "nav" | "footer" | "about";
  className?: string;
};

// The logo is the official brand asset: always rendered from the original
// master file, at its native aspect ratio, with no cropping, recoloring,
// or distortion — only its display size (and, on dark backgrounds, a
// subtle CSS brightness/contrast lift for crispness) changes per placement.
const sizeConfig: Record<
  NonNullable<LogoProps["size"]>,
  { className: string; sizes: string; onDark: boolean }
> = {
  nav: {
    className: "h-[86px] w-auto sm:h-[97px] lg:h-[108px]",
    sizes: "(min-width: 1024px) 108px, (min-width: 640px) 97px, 86px",
    onDark: true,
  },
  footer: {
    className: "h-28 w-auto sm:h-32",
    sizes: "(min-width: 640px) 128px, 112px",
    onDark: true,
  },
  about: {
    className: "h-32 w-auto sm:h-40",
    sizes: "(min-width: 640px) 160px, 128px",
    onDark: false,
  },
};

export default function Logo({ locale, size = "nav", className = "" }: LogoProps) {
  const config = sizeConfig[size];

  return (
    <Link
      href={`/${locale}#home`}
      aria-label={`${siteConfig.name} — home`}
      className={`inline-flex shrink-0 items-center ${className}`}
    >
      <Image
        src="/images/audit-integrity-logo.png"
        alt={`${siteConfig.name} — ${siteConfig.tagline}`}
        width={1024}
        height={1024}
        priority={size === "nav"}
        quality={90}
        sizes={config.sizes}
        className={`${config.className} ${config.onDark ? "brightness-105 contrast-105" : ""}`}
      />
    </Link>
  );
}
