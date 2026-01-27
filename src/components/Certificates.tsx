import { SectionWrapper } from './SectionWrapper';
import { Award, CheckCircle } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Badge } from './ui/badge';

export function Certificates() {
  const certificates = [
    {
      title: 'Evidence-based Toxicology',
      subtitle: 'Johns Hopkins University | Coursera',
      date: 'Dec 7, 2025',
      icon: <Award className="w-6 h-6" />,
      skills: ['Toxicology', 'Evidence-based'],
      image: '/website/certificates/1 (1).jpeg',
    },
    {
      title: 'Global Environmental Management',
      subtitle: 'Technical University of Denmark (DTU) | Coursera',
      date: 'Dec 16, 2025',
      icon: <CheckCircle className="w-6 h-6" />,
      skills: ['Environmental Management', 'Sustainability'],
      image: '/website/certificates/1 (2).jpeg',
    },
    {
      title: 'New paradigms in wastewater management',
      subtitle: 'Politecnico di Milano | Coursera',
      date: 'Nov 30, 2025',
      icon: <Award className="w-6 h-6" />,
      skills: ['Wastewater', 'Management'],
      image: '/website/certificates/1 (3).jpeg',
    },
    {
      title: 'The Social Dimensions of Antimicrobial Resistance',
      subtitle: 'University of Amsterdam | Coursera',
      date: 'Nov 29, 2025',
      icon: <CheckCircle className="w-6 h-6" />,
      skills: ['AMR', 'Social Dimensions'],
      image: '/website/certificates/1 (4).jpeg',
    },
    {
      title: 'Chemicals and Health',
      subtitle: 'Johns Hopkins University | Coursera',
      date: 'Dec 2, 2025',
      icon: <Award className="w-6 h-6" />,
      skills: ['Chemicals', 'Health'],
      image: '/website/certificates/1 (5).jpeg',
    },
    {
      title: 'Antimicrobial resistance - theory and methods',
      subtitle: 'Technical University of Denmark (DTU) | Coursera',
      date: 'Oct 27, 2025',
      icon: <CheckCircle className="w-6 h-6" />,
      skills: ['AMR', 'Theory', 'Methods'],
      image: '/website/certificates/1 (6).jpeg',
    },
    {
      title: 'Environmental Hazards and Global Public Health',
      subtitle: 'University of Michigan | Coursera',
      date: 'Dec 19, 2025',
      icon: <Award className="w-6 h-6" />,
      skills: ['Environmental Hazards', 'Public Health'],
      image: '/website/certificates/1 (7).jpeg',
    },
    {
      title: 'Environmental Health: the Foundation of Global Public Health',
      subtitle: 'University of Michigan | Coursera',
      date: 'Dec 20, 2025',
      icon: <CheckCircle className="w-6 h-6" />,
      skills: ['Environmental Health', 'Public Health'],
      image: '/website/certificates/1 (8).jpeg',
    },
    {
      title: 'One Health Investigations of Outbreaks and Spillover Events',
      subtitle: 'Johns Hopkins University | Coursera',
      date: 'Dec 14, 2025',
      icon: <Award className="w-6 h-6" />,
      skills: ['One Health', 'Outbreaks', 'Spillover'],
      image: '/website/certificates/1 (9).jpeg',
    },
    {
      title: 'One Health: Pandemic preparedness, prevention, and response',
      subtitle: 'Politecnico di Milano | Coursera',
      date: 'Dec 19, 2025',
      icon: <CheckCircle className="w-6 h-6" />,
      skills: ['One Health', 'Pandemic', 'Preparedness'],
      image: '/website/certificates/1 (10).jpeg',
    },
    {
      title: 'Toxicology 21: Scientific Applications',
      subtitle: 'Johns Hopkins University | Coursera',
      date: 'Dec 19, 2025',
      icon: <Award className="w-6 h-6" />,
      skills: ['Toxicology', 'Scientific Applications'],
      image: '/website/certificates/1 (11).jpeg',
    },
    {
      title: 'Circular Economy - Sustainable Materials Management',
      subtitle: 'Lund University, EIT RawMaterials, VITO, GEUS, NTUA, Ghent University, TU Delft | Coursera',
      date: 'Nov 29, 2025',
      icon: <CheckCircle className="w-6 h-6" />,
      skills: ['Circular Economy', 'Sustainability', 'Materials Management'],
      image: '/website/certificates/1 (12).jpeg',
    },
    {
      title: 'Whole genome sequencing of bacterial genomes - tools and applications',
      subtitle: 'Technical University of Denmark (DTU) | Coursera',
      date: 'Dec 13, 2025',
      icon: <Award className="w-6 h-6" />,
      skills: ['WGS', 'Bacterial Genomes', 'Bioinformatics'],
      image: '/website/certificates/1 (13).jpeg',
    },
  ];

  return (
    <SectionWrapper
      id="certificates"
      title="Certificates"
      subtitle="Professional certifications and specialized training"
      className="bg-gradient-to-br from-white to-[#F6E1F0]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certificates.map((cert, index) => (
            <div
              key={index}
              className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-[#EED1E6]"
            >
              <div className="relative h-64 overflow-hidden bg-white">
                {cert.image ? (
                  <ImageWithFallback
                    src={cert.image}
                    alt={cert.title}
                    className="w-full h-full object-contain p-2"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-white">
                    <span className="font-heading text-[#5A2653]">Ongoing</span>
                  </div>
                )}
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full flex items-center gap-2">
                  {cert.icon}
                  <span className="font-heading text-[#5A2653]">{cert.date}</span>
                </div>
                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full">
                  <span className="font-heading text-[#5A2653] text-xs">{((cert.subtitle || '').split('|')[0]).trim()}</span>
                </div>
              </div>

              <div className="p-4 min-h-40">
                <h3 className="font-heading text-[#5A2653] text-sm font-semibold line-clamp-2 mb-2">{cert.title}</h3>
                <p className="font-body text-[#7E3F74] text-xs line-clamp-2 mb-3">{cert.subtitle}</p>

                {cert.skills && (
                  <div className="flex flex-wrap gap-1.5">
                    {cert.skills.map((s, i) => (
                      <Badge
                        key={i}
                        className="bg-[#F6E1F0] text-[#5A2653] px-2 py-0.5 text-xs"
                      >
                        {s.trim()}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
