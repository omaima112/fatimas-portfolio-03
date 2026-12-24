import { SectionWrapper } from './SectionWrapper';
import { Slideshow } from './Slideshow';
import { useLanguage } from '../context/LanguageContext';

export function AcademicProjects() {
  const { t } = useLanguage();
  const projects = [
    {
      title: 'Specific Aspects of Selected Viral Diseases in Plants',
      images: Array.from(
        { length: 18 },
        (_, index) =>
          `/website/Projects/Virology/virology_page-${String(index + 1).padStart(4, '0')}.jpg`,
      ),
    },
    {
      title: 'Spray-Induced Gene Silencing in Phytopathogen Management',
      images: Array.from(
        { length: 14 },
        (_, index) =>
          `/website/Projects/SIGS/sigs_page-${String(index + 1).padStart(2, '0')}.png`,
      ),
    },
    {
      title: 'Bioconversion of Food Waste to Volatile Fatty Acids',
      images: Array.from(
        { length: 10 },
        (_, index) =>
          `/website/Projects/FoodWasteVFA/food-waste-vfa-${String(index + 1).padStart(2, '0')}.png`,
      ),
    },
  ];

  return (
    <SectionWrapper
      id="academic-projects"
      title="Academic Projects"
      subtitle="Academic projects demonstrating practical application"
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
