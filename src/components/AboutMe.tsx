import { SectionWrapper } from './SectionWrapper';

export function AboutMe() {
  const researchInterests = [
    'Environmental Contamination & Antimicrobial Resistance',
    'Coliphages & Phage-Based Biocontrol',
    'Wastewater Surveillance & Treatment',
    'One Health Approaches',
    'Sustainable Alternatives to Chemical Disinfectants',
    'Environmental Microbiology & Water Quality',
  ];

  return (
    <SectionWrapper
      id="about"
      title="About Me"
      subtitle="A glimpse into my academic journey and aspirations"
      className="bg-gradient-to-br from-white to-[#F6E1F0]"
    >
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl p-8 md:p-10 shadow-lg border border-[#EED1E6]">

          {/* TEXT */}
          <div className="space-y-6">
            <h3 className="font-heading text-[#5A2653] text-2xl mb-2">Bridging Microbiology and Environmental Health</h3>
            <p className="font-body text-gray-700 text-lg md:text-xl leading-relaxed">
              I'm a final-year Biotechnology student with research experience in antimicrobial resistance and environmental microbiology. While my academic background is in microbiology and molecular biology, I've actively worked to bridge the gap toward environmental health and toxicology.
            </p>
            <p className="font-body text-gray-700 text-lg md:text-xl leading-relaxed">
              My final year project investigates coliphage isolation from wastewater and their biocontrol potential against multidrug-resistant <i>E. coli</i> biofilms, including synergistic effects with antibiotics. This research explores biological alternatives to chemical disinfectants, addressing both antimicrobial resistance and environmental pollution.
            </p>
            <p className="font-body text-gray-700 text-lg md:text-xl leading-relaxed">
              To prepare for research in environmental contamination and toxicology, I've completed specialized coursework in One Health, environmental health, toxicology, antimicrobial resistance, and wastewater management. I've also gained practical experience in water quality analysis and pathogen detection through my internship at Pakistan's National Institutes of Health (WHO Focal Point for Food Safety).
            </p>
            <p className="font-body text-gray-700 text-lg md:text-xl leading-relaxed">
              I'm motivated to pursue advanced training that integrates environmental contamination, antimicrobial resistance, and One Health approaches to address global environmental health challenges.
            </p>
          </div>

          {/* FORCED GAP */}
          <div className="h-16 md:h-24" />

          {/* SECTIONS */}
          <div className="space-y-6">
            {/* Research Interests Section */}
            <div className="bg-white rounded-xl p-6 border border-[#EED1E6] shadow-sm">
              <h4 className="font-heading text-[#5A2653] text-xl mb-3">RESEARCH INTERESTS</h4>
              <div className="flex flex-wrap gap-2">
                {researchInterests.map((item, idx) => (
                  <span key={idx} className="px-3 py-1 bg-[#F6E1F0] text-[#5A2653] rounded-full font-heading text-sm">
                    {item}
                  </span>
                ))}
              </div>
            </div>
            {/* Beyond Science Section */}
            <div className="bg-white rounded-xl p-6 border border-[#EED1E6] shadow-sm">
              <h4 className="font-heading text-[#5A2653] text-xl mb-3">Beyond Science</h4>
              <p className="font-body text-gray-700 text-base md:text-lg leading-relaxed">
                Interest in visual storytelling, digital design, and creative projects beyond the laboratory.
              </p>
            </div>
          </div>

        </div>
      </div>
    </SectionWrapper>
  );
}
