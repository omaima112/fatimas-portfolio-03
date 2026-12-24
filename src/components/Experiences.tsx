import { useState } from 'react';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { SectionWrapper } from './SectionWrapper';
import { Slideshow } from './Slideshow';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ImageLightbox, LightboxImage } from './ImageLightbox';
import { useLanguage } from '../context/LanguageContext';

interface Experience {
  title: string;
  subtitle: string;
  description: string;
  date: string;
  images?: string[];
  image?: string;
}

export function Experiences() {
  const { t } = useLanguage();
  const [lightbox, setLightbox] = useState<{ images: LightboxImage[]; title: string } | null>(null);

  const experiences: Experience[] = [
    {
      title: 'Laboratory Intern — Molecular Biology & Plant Tissue Culture',
      subtitle:
        'National Agricultural Research Centre (NARC) / National Institute for Genomics and Advanced Biotechnology (NIGAB)',
      description:
        'Developing hands-on experience in molecular techniques, plant tissue culture techniques, and laboratory research practices. Gaining research exposure at the agriculture–environment–toxicology interface (plant stress responses to heavy metal contamination).',
      date: 'May 2026 - Ongoing',
      images: [1, 2, 3, 4, 5].map((image) => `/website/Experience/narc${image}.jpeg`),
    },
    {
      title: 'Bioinformatics Intern | The Freelance Bubble',
      subtitle: 'The Freelance Bubble',
      description:
        'Completed training in bioinformatics tools, epidemiology, systematic reviews and meta-analysis, and scientific writing.',
      date: 'August 2026',
      image: '/website/Experience/freelance-bubble-letter.jpeg',
    },
    {
      title: 'Laboratory Intern — Microbiology',
      subtitle: 'BJ Micro Lab SMC-Private Limited',
      description:
        'Gained exposure to routine microbiological workflows and aseptic laboratory practices in a diagnostic setting.',
      date: 'February 2026',
      image: '/website/Experience/bj_cert.jpeg',
    },
    {
      title: 'Laboratory Intern',
      subtitle:
        'National Institutes of Health (NIH), Islamabad - Nutrition Division (WHO Focal Point for Food Safety)',
      description:
        'Completed internship in food and water chemical and microbiological laboratories. Conducted sample handling and safety testing procedures while maintaining laboratory data and sample records. Performed microbiological testing of food and water samples, including pathogen and coliform detection, while gaining hands-on experience in sample preparation, microbial culture, and water analysis for food safety and water quality monitoring.',
      date: 'July 2025 - Aug 2025',
      images: ['/website/Experience/12.png', '/website/Experience/13.png'],
    },
  ];

  return (
    <SectionWrapper
      id="experiences"
      title="Lab Experience"
      subtitle="Laboratory experience that shaped my journey"
      className="bg-gradient-to-br from-white to-[#F6E1F0]"
    >
      <div className="max-w-3xl mx-auto space-y-6">
        {experiences.map((experience) => {
          const lightboxImages: LightboxImage[] = experience.images
            ? experience.images.map((src) => ({ src }))
            : experience.image
              ? [{ src: experience.image }]
              : [];
          const isCertificate = !experience.images && !!experience.image;

          return (
            <div
              key={experience.title}
              className="bg-white rounded-2xl shadow-md border border-[#EED1E6] overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              <div className="h-1 bg-gradient-to-r from-[#5A2653] to-[#C87BAE]" />
              <div className="flex flex-col sm:flex-row">
                <div className="flex-1 min-w-0 p-6 space-y-3">
                  <div className="flex items-start gap-2.5">
                    <Briefcase className="w-5 h-5 text-[#5A2653] flex-shrink-0 mt-0.5" />
                    <h3 className="font-heading text-[#5A2653] text-lg font-semibold leading-snug">
                      {t(experience.title)}
                    </h3>
                  </div>

                  <div className="flex items-start gap-2 ps-7">
                    <MapPin className="w-4 h-4 text-[#C87BAE] flex-shrink-0 mt-0.5" />
                    <p className="font-body text-[#7E3F74] text-sm leading-snug">
                      {t(experience.subtitle)}
                    </p>
                  </div>

                  <div className="border-t border-[#F0D8EB]" />

                  <p className="font-body text-gray-600 text-sm leading-relaxed ps-7">
                    {t(experience.description)}
                  </p>

                  <div className="flex items-center gap-2 ps-7">
                    <Calendar className="w-4 h-4 text-[#C87BAE]" />
                    <span className="font-body text-[#7E3F74] text-sm font-medium italic">
                      {t(experience.date)}
                    </span>
                  </div>
                </div>

                <div
                  className="group relative cursor-pointer overflow-hidden border-t sm:border-t-0 sm:border-s border-[#EED1E6] hover:border-[#C87BAE] transition-colors duration-200"
                  style={{ flexShrink: 0, flexBasis: 200, minHeight: 180 }}
                  role="group"
                  tabIndex={0}
                  aria-label={`${t('Click to view')}: ${t(experience.title)}`}
                  onClick={(event) => {
                    if (event.target instanceof Element && event.target.closest('button')) return;
                    setLightbox({ images: lightboxImages, title: t(experience.title) });
                  }}
                  onKeyDown={(event) => {
                    if (event.target !== event.currentTarget) return;
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      setLightbox({ images: lightboxImages, title: t(experience.title) });
                    }
                  }}
                >
                  <div className="absolute inset-0">
                    {experience.images ? (
                      <Slideshow
                        images={experience.images.map((src) => ({
                          src,
                          alt: t(experience.title),
                        }))}
                        interval={2500}
                        className="w-full h-full"
                      />
                    ) : (
                      <ImageWithFallback
                        src={experience.image!}
                        alt={t(experience.title)}
                        className={`w-full h-full ${
                          isCertificate ? 'object-contain p-2 bg-white' : 'object-cover'
                        }`}
                      />
                    )}
                  </div>

                  <div
                    className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10 bg-black/30"
                    style={{ pointerEvents: 'none' }}
                  >
                    <div className="bg-black/70 text-white text-sm font-semibold px-3 py-1.5 rounded-full">
                      {t('Click to view')}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {lightbox && (
        <ImageLightbox
          images={lightbox.images}
          title={lightbox.title}
          onClose={() => setLightbox(null)}
        />
      )}
    </SectionWrapper>
  );
}
