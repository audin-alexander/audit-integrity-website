import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import { getDictionary } from "@/i18n/get-dictionary";
import { isLocale, type Locale } from "@/i18n/config";
import { siteConfig } from "@/lib/constants";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const dict = await getDictionary(locale);
  return { title: dict.legal.privacyPolicy.title };
}

export default async function PrivacyPolicyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const dict = await getDictionary(locale);
  const t = dict.legal.privacyPolicy;

  return (
    <section className="py-32">
      <Container className="max-w-3xl">
        <h1 className="font-heading text-3xl font-semibold tracking-tight text-navy-950 sm:text-4xl">
          {t.title}
        </h1>
        <p className="mt-4 text-sm text-navy-700/70">
          {t.lastUpdated}: {new Date().getFullYear()}
        </p>

        <div className="mt-10 space-y-8 text-base leading-relaxed text-navy-700/85">
          <p>{t.intro}</p>

          <div>
            <h2 className="font-heading text-xl font-semibold text-navy-950">{t.collectTitle}</h2>
            <p className="mt-3">{t.collectBody}</p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-semibold text-navy-950">{t.useTitle}</h2>
            <p className="mt-3">{t.useBody}</p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-semibold text-navy-950">{t.contactTitle}</h2>
            <p className="mt-3">
              {t.contactBody}{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-medium text-gold-600 underline underline-offset-2"
              >
                {siteConfig.email}
              </a>
              .
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
