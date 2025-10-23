import { Locale, getTranslations } from '@/lib/getTranslations';
import Image from 'next/image';
import { EmblaCarousel } from '../common';

interface AboutSectionWithCarouselProps {
  locale: Locale;
}

const AboutSectionWithCarousel = ({
  locale,
}: AboutSectionWithCarouselProps) => {
  const t = getTranslations(locale);
  return (
    <section
      id="about"
      className="py-8 lg:py-12 2xl:py-20 bg-[var(--grey-100)]"
    >
      <div className="w-full px-4 lg:px-12 2xl:px-28">
        {/* Заголовок */}

        <h2 className="mb-6 lg:mb-8 text-[var(--white)]">{t.about.title}</h2>

        <div className="flex justify-between items-center">
          <p className="text-[var(--white)] lg:w-1/2">{t.about.description}</p>
          <Image
            src="/about-img.png"
            alt="decor"
            width={260}
            height={115}
            className="hidden lg:block"
          />
        </div>

        <h3 className="text-[var(--white)] my-4">{t.about.subtitle}</h3>

        {/* Сітка з фото */}
        {/* <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"> */}

        <EmblaCarousel>
          {t.about.team.map((member, index) => (
            <div
              key={index}
              className="relative rounded-2xl min-w-full flex-[0_0_100%] md:min-w-1/2 md:flex-[0_0_50%] xl:min-w-1/4 xl:flex-[0_0_25%] h-screen xl:h-[800px] space-y-4"
            >
              <div className="w-full h-3/4 xl:h-[600px] flex items-center justify-center rounded-t-lg">
                <Image
                  src={member.photo}
                  alt={member.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover rounded-t-lg pb-[200px]"
                />
                <div
                  className="absolute bottom-[200px] left-0 right-0 p-4 flex items-center"
                  style={{ backgroundColor: 'rgba(255, 255, 255, 0.60)' }}
                >
                  <h3>{member.name}</h3>
                </div>
              </div>
              <h4 className="text-[var(--white)]">{member.role}</h4>
              <p className="text-[var(--white)] text-base leading-relaxed">
                {member.bio}
              </p>
            </div>
          ))}
        </EmblaCarousel>
        {/* </div> */}
      </div>
    </section>
  );
};

AboutSectionWithCarousel.displayName = 'AboutSectionWithCarousel';

export default AboutSectionWithCarousel;
