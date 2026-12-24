import { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useLanguage } from '../context/LanguageContext';

export interface LightboxImage {
  src: string;
  caption?: string;
}

interface ImageLightboxProps {
  images: LightboxImage[];
  title: string;
  onClose: () => void;
}

function LightboxContent({ images, title, onClose }: ImageLightboxProps) {
  const [index, setIndex] = useState(0);
  const { t } = useLanguage();

  const previous = useCallback(
    () => setIndex((current) => (current - 1 + images.length) % images.length),
    [images.length],
  );
  const next = useCallback(
    () => setIndex((current) => (current + 1) % images.length),
    [images.length],
  );

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') previous();
      if (event.key === 'ArrowRight') next();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [next, onClose, previous]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 99999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem',
      }}
      onClick={onClose}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(0,0,0,0.78)',
          backdropFilter: 'blur(4px)',
        }}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        style={{
          position: 'relative',
          zIndex: 1,
          background: '#FDF5FB',
          borderRadius: '1rem',
          boxShadow: '0 25px 60px rgba(0,0,0,0.4)',
          width: '100%',
          maxWidth: '48rem',
          maxHeight: '90vh',
          overflowY: 'auto',
          padding: '1.5rem',
        }}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '1rem',
            right: '1rem',
            background: '#5A2653',
            color: 'white',
            borderRadius: '50%',
            width: '2rem',
            height: '2rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: 'none',
            zIndex: 2,
          }}
          aria-label={t('Close')}
        >
          <X size={16} />
        </button>

        <h2
          className="font-heading text-[#5A2653] text-xl md:text-2xl font-semibold text-center mb-5"
          style={{ paddingRight: '2.5rem' }}
        >
          {title}
        </h2>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          {images.length > 1 && (
            <button
              type="button"
              onClick={previous}
              aria-label={t('Previous image')}
              style={{
                width: '2.5rem',
                height: '2.5rem',
                border: '1px solid #EED1E6',
                borderRadius: '50%',
                background: 'white',
                flexShrink: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ChevronLeft size={20} />
            </button>
          )}

          <div
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ImageWithFallback
              src={images[index].src}
              alt={images[index].caption ?? title}
              style={{
                maxWidth: '100%',
                maxHeight: '55vh',
                objectFit: 'contain',
                borderRadius: '0.5rem',
              }}
            />
          </div>

          {images.length > 1 && (
            <button
              type="button"
              onClick={next}
              aria-label={t('Next image')}
              style={{
                width: '2.5rem',
                height: '2.5rem',
                border: '1px solid #EED1E6',
                borderRadius: '50%',
                background: 'white',
                flexShrink: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ChevronRight size={20} />
            </button>
          )}
        </div>

        {images[index].caption && (
          <p className="font-body text-[#7E3F74] text-sm mt-3 text-center">
            {images[index].caption}
          </p>
        )}

        {images.length > 1 && (
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginTop: '1rem' }}>
            {images.map((image, imageIndex) => (
              <button
                key={`${image.src}-${imageIndex}`}
                type="button"
                onClick={() => setIndex(imageIndex)}
                style={{
                  width: '0.625rem',
                  height: '0.625rem',
                  borderRadius: '50%',
                  border: 'none',
                  background: imageIndex === index ? '#5A2653' : '#EED1E6',
                }}
                aria-label={t('Go to image {number}').replace('{number}', String(imageIndex + 1))}
                aria-current={imageIndex === index ? 'true' : undefined}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function ImageLightbox(props: ImageLightboxProps) {
  return createPortal(<LightboxContent {...props} />, document.body);
}
