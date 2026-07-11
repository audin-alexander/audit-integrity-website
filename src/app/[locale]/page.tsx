import Hero from "@/components/sections/Hero";
import Trust from "@/components/sections/Trust";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Industries from "@/components/sections/Industries";
import WhyUs from "@/components/sections/WhyUs";
import CTA from "@/components/sections/CTA";
import Contact from "@/components/sections/Contact";
import { getDictionary } from "@/i18n/get-dictionary";
import { isLocale, type Locale } from "@/i18n/config";
import { siteConfig } from "@/lib/constants";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const dict = await getDictionary(locale);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: siteConfig.name,
    description: dict.meta.description,
    url: `${siteConfig.url}/${locale}`,
    email: siteConfig.email,
    telephone: siteConfig.phoneDisplay,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Riyadh",
      addressCountry: "SA",
    },
    areaServed: "SA",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Hero dict={dict} locale={locale} />
      <Trust dict={dict} />
      <About dict={dict} locale={locale} />
      <Services dict={dict} />
      <Industries dict={dict} />
      <WhyUs dict={dict} />
      <CTA dict={dict} locale={locale} />
      <Contact dict={dict} />
    </>
  );
}
