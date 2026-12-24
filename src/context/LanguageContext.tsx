import { createContext, useContext, useEffect, useMemo, useState } from 'react';

export type Language = 'en' | 'es';

const spanishTranslations: Record<string, string> = {
  "Fatima's Portfolio": 'Portafolio de Fatima',
  Homepage: 'Inicio',
  'Research Experience': 'Experiencia de investigación',
  'Lab Experience': 'Experiencia de laboratorio',
  'Academic Projects': 'Proyectos académicos',
  'Extracurricular Activities': 'Actividades extracurriculares',
  'Seminars & Workshops': 'Seminarios y talleres',
  'Poster Presentations': 'Presentaciones de pósteres',
  Awards: 'Premios',
  'Awards & Achievements': 'Premios y logros',
  Contact: 'Contacto',
  Language: 'Idioma',
  'Open menu': 'Abrir menú',
  'Close menu': 'Cerrar menú',
  'Go to home': 'Ir al inicio',
  'LinkedIn Profile': 'Perfil de LinkedIn',
  'Paw cursor': 'Cursor de patita',
  Slide: 'Diapositiva',
  'Fatima - BS Biotechnology Student': 'Fatima, estudiante de Biotecnología',
  'BS Biotechnology': 'Licenciatura en Biotecnología',
  '"Science and everyday life cannot and should not be separated." — Rosalind Franklin':
    '«La ciencia y la vida cotidiana no pueden ni deben separarse». — Rosalind Franklin',
  'Biotechnology graduate exploring antimicrobial resistance and sustainable solutions to environmental contamination through a One Health approach.':
    'Graduada en Biotecnología que explora la resistencia a los antimicrobianos y soluciones sostenibles a la contaminación ambiental desde el enfoque de Una sola salud.',
  'Get In Touch': 'Contáctame',
  'View Research Experience': 'Ver experiencia de investigación',
  'Research experience demonstrating practical application':
    'Experiencia de investigación que demuestra aplicaciones prácticas',
  'Academic projects demonstrating practical application':
    'Proyectos académicos que demuestran aplicaciones prácticas',
  'Laboratory experience that shaped my journey':
    'Experiencia de laboratorio que marcó mi trayectoria',
  'Contributing to communities and leading with purpose':
    'Contribuyendo a las comunidades y liderando con propósito',
  'Professional development events and continuous learning':
    'Actividades de desarrollo profesional y aprendizaje continuo',
  'Research showcased at academic conferences':
    'Investigación presentada en congresos académicos',
  'Recognition for academic excellence and contributions':
    'Reconocimiento a la excelencia académica y las contribuciones',
  'Contact Me': 'Contáctame',
  "Let's connect and discuss opportunities": 'Conectemos y conversemos sobre oportunidades.',
  'Coliphage Isolation and Biocontrol Potential: Synergistic Activity with Antibiotics Against Multidrug-Resistant E. coli Biofilms':
    'Aislamiento de colífagos y potencial de biocontrol: actividad sinérgica con antibióticos contra biopelículas de E. coli multirresistente',
  'Lysis Cassettes of Clavibacter Phages: A Comparative In Silico Characterization Toward Biocontrol':
    'Casetes de lisis de fagos de Clavibacter: caracterización comparativa in silico orientada al biocontrol',
  'Research Intern Plant Biotechnology NIGAB NARC':
    'Pasante de investigación en Biotecnología Vegetal en NIGAB-NARC',
  'Understanding Vitiligo: Exploring Self-Esteem & Quality of Life':
    'Comprender el vitíligo: autoestima y calidad de vida',
  'Bacterial Isolation from Traditional Fermented Foods':
    'Aislamiento de bacterias de alimentos fermentados tradicionales',
  'Specific Aspects of Selected Viral Diseases in Plants':
    'Aspectos específicos de determinadas enfermedades virales de las plantas',
  'Spray-Induced Gene Silencing in Phytopathogen Management':
    'Silenciamiento génico inducido por pulverización para el manejo de fitopatógenos',
  'Bioconversion of Food Waste to Volatile Fatty Acids':
    'Bioconversión de residuos alimentarios en ácidos grasos volátiles',
  'Laboratory Intern': 'Pasante de laboratorio',
  'Laboratory Intern — Molecular Biology & Plant Tissue Culture':
    'Pasante de laboratorio — Biología molecular y cultivo de tejidos vegetales',
  'National Agricultural Research Centre (NARC) / National Institute for Genomics and Advanced Biotechnology (NIGAB)':
    'Centro Nacional de Investigación Agrícola (NARC) / Instituto Nacional de Genómica y Biotecnología Avanzada (NIGAB)',
  'Developing hands-on experience in molecular techniques, plant tissue culture techniques, and laboratory research practices. Gaining research exposure at the agriculture–environment–toxicology interface (plant stress responses to heavy metal contamination).':
    'Adquiriendo experiencia práctica en técnicas moleculares, cultivo de tejidos vegetales y prácticas de investigación de laboratorio. Explorando la relación entre agricultura, medioambiente y toxicología, incluidas las respuestas de las plantas al estrés causado por metales pesados.',
  'May 2026 - Ongoing': 'mayo de 2026 - actualidad',
  'Laboratory Intern — Microbiology': 'Pasante de laboratorio — Microbiología',
  'BJ Micro Lab SMC-Private Limited': 'BJ Micro Lab SMC-Private Limited',
  'Gained exposure to routine microbiological workflows and aseptic laboratory practices in a diagnostic setting.':
    'Adquirió experiencia en procedimientos microbiológicos rutinarios y prácticas asépticas de laboratorio en un entorno de diagnóstico.',
  'February 2026': 'febrero de 2026',
  'Bioinformatics Intern | The Freelance Bubble':
    'Pasante de bioinformática | The Freelance Bubble',
  'Completed training in bioinformatics tools, epidemiology, systematic reviews and meta-analysis, and scientific writing.':
    'Completó formación en herramientas de bioinformática, epidemiología, revisiones sistemáticas y metaanálisis, y redacción científica.',
  'August 2026': 'agosto de 2026',
  'Click to view': 'Haz clic para ver',
  Close: 'Cerrar',
  'Go to image {number}': 'Ir a la imagen {number}',
  'National Institutes of Health (NIH), Islamabad - Nutrition Division (WHO Focal Point for Food Safety)':
    'Institutos Nacionales de Salud (NIH), Islamabad - División de Nutrición (Centro Focal de la OMS para la Inocuidad Alimentaria)',
  'Completed internship in food and water chemical and microbiological laboratories. Conducted sample handling and safety testing procedures while maintaining laboratory data and sample records. Performed microbiological testing of food and water samples, including pathogen and coliform detection, while gaining hands-on experience in sample preparation, microbial culture, and water analysis for food safety and water quality monitoring.':
    'Realizó una pasantía en laboratorios químicos y microbiológicos de alimentos y agua. Llevó a cabo la manipulación de muestras y procedimientos de pruebas de seguridad, manteniendo datos y registros de laboratorio. Realizó pruebas microbiológicas de muestras de alimentos y agua, incluida la detección de patógenos y coliformes, y adquirió experiencia práctica en preparación de muestras, cultivo microbiano y análisis de agua para la inocuidad alimentaria y el control de la calidad del agua.',
  'Ambassador & Internee — CLC Creative Leadership Conference 2.0':
    'Embajadora y pasante — Conferencia de Liderazgo Creativo CLC 2.0',
  'Conference Ambassador | Social media, blogs, and publications team':
    'Embajadora de la conferencia | Equipo de redes sociales, blogs y publicaciones',
  '• Served as conference ambassador while managing social media content for blogs, writing, and publications team.':
    '• Se desempeñó como embajadora de la conferencia y gestionó contenido para redes sociales, blogs y publicaciones.',
  '• Demonstrated leadership and communication skills by leading essay competition outreach initiative, successfully engaging multiple colleges and coordinating institutional participation to drive student enrollment.':
    '• Demostró liderazgo y capacidad de comunicación al dirigir la difusión de un concurso de ensayos, involucrando a varias universidades y coordinando su participación para fomentar la inscripción de estudiantes.',
  'Conference opening and welcome': 'Apertura y bienvenida de la conferencia',
  'Closing session highlights': 'Momentos destacados de la sesión de clausura',
  'July 2024 - Oct 2024': 'julio de 2024 - octubre de 2024',
  'Sept 2023 - Apr 2024': 'septiembre de 2023 - abril de 2024',
  'Feb 2024 - July 2025': 'febrero de 2024 - julio de 2025',
  'July 2025 - Aug 2025': 'julio de 2025 - agosto de 2025',
  'Volunteer — RWS Charity Organization': 'Voluntaria — Organización benéfica RWS',
  'Community fundraising and outreach': 'Recaudación de fondos y apoyo comunitario',
  'Promoted organizational fundraising initiatives and raised donations for underprivileged individuals in the community.':
    'Promovió iniciativas de recaudación de fondos y reunió donaciones para personas desfavorecidas de la comunidad.',
  'Volunteer — Scholarship Insights / Global Scholarship Network':
    'Voluntaria — Scholarship Insights / Global Scholarship Network',
  'Outreach and speaker coordination': 'Difusión y coordinación de ponentes',
  'Conducted outreach to international scholarship recipients and coordinated their participation as guest speakers, enhancing student exposure to global academic pathways.':
    'Se comunicó con beneficiarios internacionales de becas y coordinó su participación como ponentes invitados, ampliando el conocimiento del alumnado sobre oportunidades académicas internacionales.',
  'Breast Cancer Awareness': 'Concienciación sobre el cáncer de mama',
  'Organizer | Oct 2024': 'Organizadora | oct. de 2024',
  'Awareness and educational seminar on breast cancer':
    'Seminario educativo y de concienciación sobre el cáncer de mama',
  'Biotechnology Career Campus: Finding your Way':
    'Orientación profesional en Biotecnología: encuentra tu camino',
  'Organizer | 2024': 'Organizadora | 2024',
  'Career guidance and opportunities in biotechnology':
    'Orientación profesional y oportunidades en Biotecnología',
  'Translating Bioinformatics Research into Clinical Practices':
    'Aplicación clínica de la investigación en bioinformática',
  'Workshop on applying bioinformatics research to clinical settings':
    'Taller sobre la aplicación de la investigación en bioinformática al ámbito clínico',
  'International E-Workshop on Molecular Informatics':
    'Taller internacional en línea sobre informática molecular',
  'Online workshop on molecular informatics techniques':
    'Taller en línea sobre técnicas de informática molecular',
  'Hands-on microbiology workshop': 'Taller práctico de microbiología',
  'Practical microbiology laboratory workshop':
    'Taller práctico de laboratorio de microbiología',
  'Bioethics and biosafety workshop': 'Taller de bioética y bioseguridad',
  'Workshop on bioethics principles and biosafety protocols':
    'Taller sobre principios de bioética y protocolos de bioseguridad',
  'Industrial Biotechnology Applications and Innovations':
    'Aplicaciones e innovaciones de la Biotecnología Industrial',
  'Innovent 2025 | Inter-university Biotech Competition':
    'Innovent 2025 | Competencia interuniversitaria de Biotecnología',
  'Led 4-member team to 2nd place finish with cash prize. Designed poster content and coordinated presentation strategy. Served as primary presenter for the project.':
    'Lideró un equipo de cuatro integrantes que obtuvo el segundo lugar y un premio en efectivo. Diseñó el contenido del póster y coordinó la estrategia de presentación. Fue la presentadora principal del proyecto.',
  'Poster design and presentation': 'Diseño y presentación del póster',
  'Team coordination and Q&A': 'Coordinación del equipo y preguntas',
  '2nd Place': '2.º lugar',
  'Research Methodology in Biological Sciences':
    'Metodología de investigación en ciencias biológicas',
  'University Poster Presentation, 2024':
    'Presentación de póster universitaria, 2024',
  'Led team of 6 members, coordinating research, design, and presentation strategies. Synthesized and visualized complex research methodologies from published literature. Delivered presentation to academic panel as part of research exposure training.':
    'Lideró un equipo de seis integrantes y coordinó la investigación, el diseño y la estrategia de presentación. Sintetizó y representó metodologías de investigación complejas a partir de literatura publicada. Presentó el trabajo ante un panel académico como parte de una actividad de formación en investigación.',
  '2nd Position': 'Segundo lugar',
  'Inter-University Innovent 2025': 'Innovent Interuniversitario 2025',
  'Secured second position at the Inter-University Innovent 2025 competition.':
    'Obtuvo el segundo lugar en la competencia Innovent Interuniversitario 2025.',
  'Merit-Based Laptop Award': 'Premio de computadora portátil por mérito académico',
  'Received a merit-based laptop award from IIUI.':
    'Recibió de IIUI un premio de laptop por mérito académico.',
  'Gold Medalist': 'Medallista de oro',
  'Highschool | 2022': 'Escuela secundaria | 2022',
  'Awarded gold medal distinction in high school.':
    'Recibió una medalla de oro por su desempeño en la escuela secundaria.',
  "I'm always open to discussing research opportunities, collaborations, or any questions you may have about my work.":
    'Estoy disponible para conversar sobre oportunidades de investigación, colaboraciones o cualquier pregunta sobre mi trabajo.',
  'Made with': 'Hecho con',
  'All rights reserved.': 'Todos los derechos reservados.',
  'Previous image': 'Imagen anterior',
  'Next image': 'Imagen siguiente',
};

interface LanguageContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (text: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    if (typeof window === 'undefined') return 'en';
    return window.localStorage.getItem('portfolio-language') === 'es' ? 'es' : 'en';
  });

  useEffect(() => {
    window.localStorage.setItem('portfolio-language', language);
    document.documentElement.lang = language;
    document.title =
      language === 'es' ? 'Portafolio académico de Fatima' : 'Premium Academic Portfolio Website';
  }, [language]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      setLanguage,
      t: (text) => (language === 'es' ? spanishTranslations[text] ?? text : text),
    }),
    [language],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
}
