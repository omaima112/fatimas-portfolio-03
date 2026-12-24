import { Heart, Linkedin, Mail } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface FooterProps {
  onNavigate: (page: 'Lab Experience' | 'Research Experience' | 'Academic Projects' | 'Contact') => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const { t } = useLanguage();

  return (
    <footer className="bg-gradient-to-br from-[#5A2653] to-[#7E3F74] text-white py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left Side */}
          <div className="text-center md:text-left">
            <h3 className="font-heading mb-2">Fatima</h3>
            <p className="font-body opacity-90">{t('BS Biotechnology')}</p>
          </div>

          {/* Center - Links */}
          <div className="flex flex-wrap justify-center gap-6">
            <button
              type="button"
              onClick={() => onNavigate('Research Experience')}
              className="font-heading hover:text-[#EED1E6] transition-colors duration-200"
            >
              {t('Research Experience')}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('Lab Experience')}
              className="font-heading hover:text-[#EED1E6] transition-colors duration-200"
            >
              {t('Lab Experience')}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('Academic Projects')}
              className="font-heading hover:text-[#EED1E6] transition-colors duration-200"
            >
              {t('Academic Projects')}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('Contact')}
              className="font-heading hover:text-[#EED1E6] transition-colors duration-200"
            >
              {t('Contact')}
            </button>
          </div>

          {/* Right Side - Social */}
          <div className="flex items-center gap-4">
            <a
              href="https://www.linkedin.com/in/fatima-m-mushtaq-186999384"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors duration-200"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="mailto:fatima.mushtaq40@gmail.com"
              className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors duration-200"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-white/20 text-center">
          <p className="font-body flex items-center justify-center gap-2 opacity-90">
            {t('Made with')} <Heart className="w-4 h-4 fill-current" /> © {currentYear} Fatima. {t('All rights reserved.')}
          </p>
        </div>
      </div>
    </footer>
  );
}
