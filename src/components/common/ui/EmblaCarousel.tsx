'use client';

import useEmblaCarousel from 'embla-carousel-react';
import { useCallback, useEffect, useRef } from 'react';
import Button from './CustomButton';
import { NextArrowIcon, PrevArrowIcon } from '@/components/icons';
import Autoplay from 'embla-carousel-autoplay';

interface EmblaCarouselProps {
  section?: boolean;
  title?: string;
  titleColor?: string;
  autoplay?: boolean;
  autoplayDelay?: number;
  children: React.ReactNode;
}

const EmblaCarousel = ({
  section = false,
  title,
  titleColor,
  autoplay,
  autoplayDelay,
  children,
}: EmblaCarouselProps) => {
  const plugins = autoplay ? [Autoplay({ delay: autoplayDelay })] : [];
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: section,
      align: 'start',
      slidesToScroll: 1,
    },
    plugins
  );

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const containerRef = useRef<HTMLDivElement>(null);
  const touchStartRef = useRef({ x: 0, y: 0 });
  const isDraggingRef = useRef(false);
  const canScroll = useRef({
    prev: true,
    next: true,
  });

  // Ефект для оновлення стану можливості скролу (prev/next)
  useEffect(() => {
    if (!emblaApi) return;

    // Функція, що оновлює ref
    const updateScrollAbility = () => {
      canScroll.current = {
        prev: emblaApi.canScrollPrev(),
        next: emblaApi.canScrollNext(),
      };
    };

    // Встановлюємо початковий стан при завантаженні
    updateScrollAbility();

    // Додаємо слухачів на події 'select' (зміна слайда) та 'reInit' (ресайз тощо)
    emblaApi.on('select', updateScrollAbility);
    emblaApi.on('reInit', updateScrollAbility);

    // Прибираємо слухачів при розмонтуванні компонента
    return () => {
      emblaApi.off('select', updateScrollAbility);
      emblaApi.off('reInit', updateScrollAbility);
    };
  }, [emblaApi]); // Залежність лише від emblaApi

  // Перехоплення touch евентів
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleTouchStart = (e: TouchEvent) => {
      touchStartRef.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
      };
      isDraggingRef.current = false;
    };

    // const handleTouchMove = (e: TouchEvent) => {
    //   if (!touchStartRef.current) return;

    //   const deltaX = e.touches[0].clientX - touchStartRef.current.x;
    //   const deltaY = e.touches[0].clientY - touchStartRef.current.y;

    //   // Якщо рух більш вертикальний (скрол)
    //   if (Math.abs(deltaY) > Math.abs(deltaX)) {
    //     // Вверх (deltaY < 0) = наступний слайд, потрібна можливість скролити вперед
    //     // Вниз (deltaY > 0) = попередній слайд, потрібна можливість скролити назад
    //     const isScrollingDown = deltaY > 0;
    //     const canScrollInDirection = isScrollingDown
    //       ? canScroll.current.prev
    //       : canScroll.current.next;

    //     if (canScrollInDirection) {
    //       e.preventDefault();
    //       isDraggingRef.current = true;
    //     }
    //   }
    // };

    // const handleTouchMove = (e: TouchEvent) => {
    //   if (!touchStartRef.current) return;

    //   // 👇 ПЕРЕВІРКА ПОЛОЖЕННЯ КОНТЕЙНЕРА
    //   const container = containerRef.current;
    //   if (!container) return;

    //   // Отримуємо позицію контейнера
    //   const rect = container.getBoundingClientRect();
    //   console.log(rect);

    //   // 👇 ОНОВЛЕНА ПЕРЕВІРКА: чи контейнер ПОВНІСТЮ в екрані
    //   // Отримуємо висоту видимої області екрану
    //   const viewportHeight =
    //     window.innerHeight || document.documentElement.clientHeight;

    //   console.log(viewportHeight);

    //   // Перевіряємо, чи верх І низ контейнера знаходяться в межах екрану
    //   const isFullyInView =
    //     rect.top >= 0 && rect.bottom - 100 <= viewportHeight;
    //   console.log(isFullyInView);
    //   // 👆 КІНЕЦЬ ПЕРЕВІРКИ

    //   const deltaX = e.touches[0].clientX - touchStartRef.current.x;
    //   const deltaY = e.touches[0].clientY - touchStartRef.current.y;

    //   // Якщо рух більш вертикальний (скрол)
    //   if (Math.abs(deltaY) > Math.abs(deltaX)) {
    //     const isScrollingDown = deltaY > 0;
    //     const canScrollInDirection = isScrollingDown
    //       ? canScroll.current.prev
    //       : canScroll.current.next;

    //     // 👇 ОНОВЛЕНА УМОВА
    //     // Блокуємо скрол сторінки ТІЛЬКИ ЯКЩО контейнер вже вгорі
    //     // І карусель може скролитись
    //     if (isFullyInView && canScrollInDirection) {
    //       e.preventDefault();
    //       isDraggingRef.current = true;
    //     }
    //     // 👆 КІНЕЦЬ ОНОВЛЕННЯ

    //     // Якщо isAtTop = false (контейнер ще не доїхав до верху),
    //     // e.preventDefault() не викличеться, і сторінка продовжить
    //     // скролитись як зазвичай.
    //   }
    // };

    const handleTouchMove = (e: TouchEvent) => {
      if (!touchStartRef.current) return;

      const container = containerRef.current;
      if (!container) return;

      const deltaX = e.touches[0].clientX - touchStartRef.current.x;
      const deltaY = e.touches[0].clientY - touchStartRef.current.y;

      // Якщо рух більш вертикальний (скрол)
      if (Math.abs(deltaY) > Math.abs(deltaX)) {
        const rect = container.getBoundingClientRect();

        // Вважаємо, що контейнер "вгорі", якщо він на 10px
        // вище або нижче верху екрану
        const isAtTop = rect.top <= 10;

        const isScrollingDown = deltaY > 0;
        const canScrollInDirection = isScrollingDown
          ? canScroll.current.prev
          : canScroll.current.next;

        // "Захоплюємо" скрол, ТІЛЬКИ ЯКЩО контейнер вже вгорі
        // І карусель може скролитись
        if (isAtTop && canScrollInDirection) {
          e.preventDefault();
          isDraggingRef.current = true;
        }
        // В іншому випадку (isAtTop = false), e.preventDefault()
        // не спрацює, і сторінка продовжить скролитись.
      }
    };

    // const handleTouchEnd = (e: TouchEvent) => {
    //   if (!isDraggingRef.current) return;

    //   const deltaY = e.changedTouches[0].clientY - touchStartRef.current.y;
    //   const threshold = 30;

    //   if (Math.abs(deltaY) > threshold) {
    //     if (deltaY < 0) {
    //       // Вверх = наступний слайд
    //       if (canScroll.current.next) {
    //         emblaApi?.scrollNext();
    //       }
    //     } else {
    //       // Вниз = попередній слайд
    //       if (canScroll.current.prev) {
    //         emblaApi?.scrollPrev();
    //       }
    //     }
    //   }

    //   isDraggingRef.current = false;
    // };

    const handleTouchEnd = (e: TouchEvent) => {
      if (!isDraggingRef.current) return;

      const container = containerRef.current;
      // Ми скинемо isDraggingRef в будь-якому випадку в кінці
      isDraggingRef.current = false;

      if (!container) return;

      const deltaY = e.changedTouches[0].clientY - touchStartRef.current.y;
      const threshold = 30; // Ваш поріг спрацювання

      if (Math.abs(deltaY) > threshold) {
        // 👇 НОВА ЛОГІКА "SNAP-TO-TOP"
        const rect = container.getBoundingClientRect();

        // Перевіряємо, чи контейнер не ідеально вгорі
        // (допуск 1px для точності)
        if (Math.abs(rect.top) > 1) {
          // Миттєво вирівнюємо контейнер по верху вікна
          window.scrollTo({
            top: window.scrollY + rect.top,
            behavior: 'auto', // 'auto' для миттєвого "прилипання"
          });
        }
        // 👆 КІНЕЦЬ НОВОЇ ЛОГІКИ

        // Логіка скролу каруселі (залишається як була)
        if (deltaY < 0) {
          // Вверх = наступний слайд
          if (canScroll.current.next) {
            emblaApi?.scrollNext();
          }
        } else {
          // Вниз = попередній слайд
          if (canScroll.current.prev) {
            emblaApi?.scrollPrev();
          }
        }
      }

      // Перенесено вище, щоб уникнути подвійного коду
      // isDraggingRef.current = false;
    };

    container.addEventListener('touchstart', handleTouchStart, {
      passive: true,
    });
    container.addEventListener('touchmove', handleTouchMove, {
      passive: false,
    });
    container.addEventListener('touchend', handleTouchEnd, { passive: true });

    return () => {
      container.removeEventListener('touchstart', handleTouchStart);
      container.removeEventListener('touchmove', handleTouchMove);
      container.removeEventListener('touchend', handleTouchEnd);
    };
  }, [emblaApi, canScroll]);

  if (!section) {
    return (
      <div
        className="relative w-full"
        ref={containerRef}
      >
        {/* Контейнер слайдера */}
        <div
          className="overflow-hidden"
          ref={emblaRef}
        >
          <div className="flex">{children}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative px-4 lg:px-12 2xl:px-28">
      {/* Хедер з кнопками */}
      <div className="flex justify-between items-center mb-8">
        <h2 className={titleColor}>{title}</h2>
        <div className="flex space-x-2">
          <Button onClick={scrollPrev}>
            <PrevArrowIcon
              width={13}
              height={12}
            />
          </Button>
          <Button onClick={scrollNext}>
            <NextArrowIcon
              width={13}
              height={12}
            />
          </Button>
        </div>
      </div>

      {/* Контейнер слайдера */}
      <div
        className="overflow-hidden"
        ref={emblaRef}
      >
        <div className="flex">{children}</div>
      </div>
    </div>
  );
};

EmblaCarousel.displayName = 'EmblaCarousel';
export default EmblaCarousel;
