

import React, { useState } from 'react';

import { AnimatePresence, motion } from 'motion/react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Experiences } from './components/Experiences';
import { Leadership } from './components/Leadership';
import { Seminars } from './components/Seminars';
import { PosterPresentations } from './components/PosterPresentations';
import { Projects } from './components/Projects';
import { AcademicProjects } from './components/AcademicProjects';
import { Awards } from './components/Awards';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { useLanguage } from './context/LanguageContext';

type PageKey =
  | 'Homepage'
  | 'Lab Experience'
  | 'Extracurricular Activities'
  | 'Seminars & Workshops'
  | 'Academic Projects'
  | 'Poster Presentations'
  | 'Research Experience'
  | 'Awards'
  | 'Contact';

const pageOrder: PageKey[] = [
  'Homepage',
  'Research Experience',
  'Lab Experience',
  'Academic Projects',
  'Extracurricular Activities',
  'Seminars & Workshops',
  'Poster Presentations',
  'Awards',
  'Contact',
];

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageKey>('Homepage');
  const { t } = useLanguage();
  // Mobile paw overlay state
  const [pawPos, setPawPos] = useState<{ x: number; y: number } | null>(null);

  // Show paw overlay only on mobile (pointer: coarse)
  // This effect adds/removes touch event listeners
  React.useEffect(() => {
    const isMobile = window.matchMedia('(pointer: coarse)').matches;
    if (!isMobile) return;

    const handleTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      setPawPos({ x: touch.clientX, y: touch.clientY });
    };
    const handleTouchEnd = () => setPawPos(null);

    window.addEventListener('touchmove', handleTouchMove);
    window.addEventListener('touchend', handleTouchEnd);
    return () => {
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, []);


  const renderPage = (page: PageKey) => {
    switch (page) {
          case 'Homepage':
        return <Hero onNavigate={(p) => setCurrentPage(p as PageKey)} />;
      case 'Lab Experience':
        return <Experiences />;
      case 'Extracurricular Activities':
        return <Leadership />;
      case 'Seminars & Workshops':
        return <Seminars />;
      case 'Academic Projects':
        return <AcademicProjects />;
      case 'Poster Presentations':
        return <PosterPresentations />;
      case 'Research Experience':
        return <Projects />;
      case 'Awards':
        return <Awards />;
      case 'Contact':
        return <Contact />;
      default:
            return <Hero onNavigate={(p) => setCurrentPage(p as PageKey)} />;
    }
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-white flex flex-col">
      {/* Mobile paw overlay */}
      {pawPos && (
        <img
          src="/cursors/cat-paw.png"
          alt={t('Paw cursor')}
          style={{
            position: 'fixed',
            left: pawPos.x - 16,
            top: pawPos.y - 16,
            width: 32,
            height: 32,
            pointerEvents: 'none',
            zIndex: 9999,
          }}
        />
      )}
      <Header
        pages={pageOrder}
        currentPage={currentPage}
        onNavigate={(p) => setCurrentPage(p as PageKey)}
      />

      <main className="flex-1 w-full flex items-start justify-start overflow-y-auto">
        <div className="w-full h-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="w-full h-full"
            >
              {renderPage(currentPage)}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      <Footer onNavigate={(p) => setCurrentPage(p as PageKey)} />
    </div>
  );
}
