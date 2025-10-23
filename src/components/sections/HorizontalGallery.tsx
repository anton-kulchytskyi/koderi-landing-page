'use client';

import Image from 'next/image';
import { useScroll, useTransform, useSpring, motion } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { getTranslations, Locale } from '@/lib/getTranslations';

// const IMAGES = [
//   '/team/yuliia.webp',
//   '/team/anton.webp',
//   '/team/natali.webp',
//   '/team/sergii.webp',
// ];

interface HorizontalGalleryProps {
  locale: Locale;
}

const HorizontalGallery = ({ locale }: HorizontalGalleryProps) => {
  const t = getTranslations(locale);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const checkDesktop = () => {
      setIsDesktop(window.innerWidth >= 640);
    };

    checkDesktop();
    window.addEventListener('resize', checkDesktop);
    return () => window.removeEventListener('resize', checkDesktop);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const rawX = useTransform(scrollYProgress, [0, 1], ['0%', '-300%']);
  const scrollX = useSpring(rawX, { mass: 1, stiffness: 100, damping: 20 });

  return (
    <section
      // ref={containerRef}
      className="py-8 lg:py-12 2xl:py-20 bg-[var(--grey-100)] overflow-hidden"
    >
      <div className="w-full px-4 lg:px-12 2xl:px-28">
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
        {isDesktop ? (
          // Десктоп - звичайний гід
          // <div className="max-w-7xl mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {t.about.team.map((member, index) => (
              <div
                key={index}
                className="relative rounded-2xl min-w-full flex-[0_0_100%] lg:min-w-1/2 lg:flex-[0_0_50%] 2xl:min-w-1/4 2xl:flex-[0_0_25%] h-[800px] space-y-4"
              >
                <div className="w-full h-[600px] flex items-center justify-center rounded-t-lg">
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
          </div>
        ) : (
          // </div>
          // Мобільні/планшети - горизонтальний скрол
          <>
            {/* <div style={{ height: '400vh' }}> */}
            <div
              ref={containerRef}
              className="sticky top-0 bottom-0 h-screen overflow-hidden flex items-center gap-8"
            >
              <motion.div
                style={{ x: scrollX }}
                className="flex will-change-transform"
              >
                {t.about.team.map((member, index) => (
                  <div
                    key={index}
                    className="relative rounded-2xl min-w-full flex-[0_0_100%] h-[800px] space-y-4"
                  >
                    <div className="w-full h-[600px] flex items-center justify-center rounded-t-lg">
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
              </motion.div>
            </div>
            {/* </div> */}
          </>
        )}
      </div>
    </section>
  );
};

HorizontalGallery.displayName = 'HorizontalGallery';

export default HorizontalGallery;
