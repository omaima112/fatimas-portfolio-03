import { useEffect, useRef, useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useLanguage } from '../context/LanguageContext';

interface Slide {
  src: string;
  caption?: string;
  alt?: string;
}

interface SlideshowProps {
  images: Slide[];
  interval?: number; // ms
  autoPlay?: boolean;
  className?: string;
  transition?: 'replace' | 'slide';
  pauseOnInteraction?: boolean;
}

export function Slideshow({
  images,
  interval = 3000,
  autoPlay = true,
  className = '',
  transition = 'replace',
  pauseOnInteraction = false,
}: SlideshowProps) {
  const [idx, setIdx] = useState(0);
  const isSideBySide = transition === 'slide';
  const { t } = useLanguage();
  const [isHovered, setIsHovered] = useState(false);
  const [isManuallyPaused, setIsManuallyPaused] = useState(false);
  const manualPauseTimer = useRef<number | undefined>(undefined);
  const isPaused = pauseOnInteraction && (isHovered || isManuallyPaused);

  useEffect(() => {
    if (!autoPlay || !images || images.length <= 1 || isPaused) return;
    const t = window.setInterval(() => setIdx((i) => (i + 1) % images.length), interval);
    return () => window.clearInterval(t);
  }, [autoPlay, images, interval, isPaused]);

  useEffect(
    () => () => {
      if (manualPauseTimer.current !== undefined) {
        window.clearTimeout(manualPauseTimer.current);
      }
    },
    [],
  );

  const pauseAfterManualChange = () => {
    if (!pauseOnInteraction) return;
    setIsManuallyPaused(true);
    if (manualPauseTimer.current !== undefined) {
      window.clearTimeout(manualPauseTimer.current);
    }
    manualPauseTimer.current = window.setTimeout(() => {
      setIsManuallyPaused(false);
      manualPauseTimer.current = undefined;
    }, 5000);
  };

  if (!images || images.length === 0) return null;

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      onPointerEnter={
        pauseOnInteraction
          ? (event) => {
              if (event.pointerType !== 'touch') setIsHovered(true);
            }
          : undefined
      }
      onPointerLeave={
        pauseOnInteraction
          ? (event) => {
              if (event.pointerType !== 'touch') setIsHovered(false);
            }
          : undefined
      }
      onFocusCapture={pauseOnInteraction ? pauseAfterManualChange : undefined}
    >
      {isSideBySide ? (
        <div
          className="flex h-full w-full transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${idx * 100}%)` }}
        >
          {images.map((image, slideIndex) => (
            <div key={`${image.src}-${slideIndex}`} className="relative h-full w-full shrink-0">
              <ImageWithFallback
                src={image.src}
                alt={image.alt ?? image.caption ?? `${t('Slide')} ${slideIndex + 1}`}
                className="h-full w-full object-cover"
              />
              {image.caption && (
                <div className="absolute left-4 bottom-4 text-white">{image.caption}</div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="relative h-full w-full">
          <ImageWithFallback
            src={images[idx].src}
            alt={images[idx].alt ?? images[idx].caption ?? `${t('Slide')} ${idx + 1}`}
            className="w-full h-full object-cover transition-transform duration-500"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"
            style={{ pointerEvents: 'none' }}
          />

          {images[idx].caption && (
            <div className="absolute left-4 bottom-4 text-white">{images[idx].caption}</div>
          )}
        </div>
      )}
      {images.length > 1 && (
        isSideBySide ? (
          <>
            <button
              aria-label={t('Previous image')}
              onClick={() => {
                pauseAfterManualChange();
                setIdx((i) => (i - 1 + images.length) % images.length);
              }}
              style={{
                position: 'absolute',
                top: '50%',
                left: '12px',
                transform: 'translateY(-50%)',
                zIndex: 10,
                width: '48px',
                height: '48px',
                padding: 0,
                border: 0,
                borderRadius: '50%',
                backgroundColor: '#231F20',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" width="26" height="26" fill="none">
                <path
                  d="m15 18-6-6 6-6"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button
              aria-label={t('Next image')}
              onClick={() => {
                pauseAfterManualChange();
                setIdx((i) => (i + 1) % images.length);
              }}
              style={{
                position: 'absolute',
                top: '50%',
                right: '12px',
                transform: 'translateY(-50%)',
                zIndex: 10,
                width: '48px',
                height: '48px',
                padding: 0,
                border: 0,
                borderRadius: '50%',
                backgroundColor: '#231F20',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" width="26" height="26" fill="none">
                <path
                  d="m9 18 6-6-6-6"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </>
        ) : (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 flex flex-col gap-2">
            <button
              aria-label={t('Previous image')}
              onClick={() => {
                pauseAfterManualChange();
                setIdx((i) => (i - 1 + images.length) % images.length);
              }}
              className="bg-white/80 rounded-full p-1 shadow"
            >
              ◀
            </button>
            <button
              aria-label={t('Next image')}
              onClick={() => {
                pauseAfterManualChange();
                setIdx((i) => (i + 1) % images.length);
              }}
              className="bg-white/80 rounded-full p-1 shadow"
            >
              ▶
            </button>
          </div>
        )
      )}
    </div>
  );
}
