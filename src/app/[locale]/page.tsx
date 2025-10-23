import { Locale } from '@/lib/getTranslations';

import {
  AboutSection,
  AboutSectionWithCarousel,
  FormSection,
  HeroSection,
  // HorizontalGallery,
  ImgSection,
  PortfolioSection,
  ReviewsSection,
  ServicesSection,
  TechnologiesSection,
  WorkProcess,
} from '@/components/sections';

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;

  return (
    <main className="relative">
      <HeroSection locale={locale} />
      <ServicesSection locale={locale} />
      <ImgSection />
      <WorkProcess locale={locale} />
      <PortfolioSection locale={locale} />
      <TechnologiesSection locale={locale} />
      <ReviewsSection locale={locale} />
      <AboutSection locale={locale} />
      <AboutSectionWithCarousel locale={locale} />
      <FormSection locale={locale} />
      {/* <HorizontalGallery locale={locale} />
      <FormSection locale={locale} /> */}
    </main>
  );
}
