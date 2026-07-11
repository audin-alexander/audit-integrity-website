import type { Metadata } from "next";
import ComingSoon from "@/components/sections/ComingSoon";
import { getDictionary } from "@/i18n/get-dictionary";
import { isLocale, type Locale } from "@/i18n/config";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const dict = await getDictionary(locale);
  return { title: dict.comingSoon.insights.title };
}

export default async function InsightsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const dict = await getDictionary(locale);

  return (
    <ComingSoon
      title={dict.comingSoon.insights.title}
      description={dict.comingSoon.insights.description}
      dict={dict}
      locale={locale}
    />
  );
}
