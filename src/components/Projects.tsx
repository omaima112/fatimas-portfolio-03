import { SectionWrapper } from './SectionWrapper';
import { Slideshow } from './Slideshow';
import { useLanguage } from '../context/LanguageContext';

export function Projects() {
  const { t } = useLanguage();
  const projects = [
    {
      title: 'Coliphage Isolation and Biocontrol Potential: Synergistic Activity with Antibiotics Against Multidrug-Resistant E. coli Biofilms',
      images: [1, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 47, 48, 49, 50].map(
        (slide) => `/website/Projects/Coliphage/${slide}.png`,
      ),
    },
    {
      title: 'Lysis Cassettes of Clavibacter Phages: A Comparative In Silico Characterization Toward Biocontrol',
      images: [
        '/website/Projects/ClavibacterPhages/cover.jpeg',
        '/website/Projects/ClavibacterPhages/research-questions.png',
      ],
    },
    {
      title: 'Research Intern Plant Biotechnology NIGAB NARC',
      images: Array.from(
        { length: 13 },
        (_, index) =>
          `/website/Projects/NIGAB/nigab-${String(index + 1).padStart(2, '0')}.png`,
      ),
    },
  ];

  return (
    <SectionWrapper
      id="projects"
      title="Research Experience"
      subtitle="Research experience demonstrating practical application"
      className="bg-gradient-to-br from-white to-[#F6E1F0]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-[#EED1E6]"
            >
              <div className="relative h-80 md:h-[28rem] overflow-hidden bg-[#F6E1F0]">
                <Slideshow
                  images={project.images.map((src) => ({ src, alt: t(project.title) }))}
                  className="w-full h-full"
                  interval={5000}
                  autoPlay={false}
                  transition="slide"
                />
              </div>
              
              <div className="p-6">
                <h3 className="font-heading text-[#5A2653] mb-3 text-2xl md:text-3xl font-semibold">{t(project.title)}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
