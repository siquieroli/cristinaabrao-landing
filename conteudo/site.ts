// Conteúdo INICIAL do site. Depois do primeiro salvamento no painel, vale o que está gravado.
// Quem lê o conteúdo em vigor é lerSite(), em servidor/conteudo.ts.

import type { Idioma } from "./idiomas";

/** Tradução vazia mostra o português. */
export type Traduzido = Record<Idioma, string>;
export type ItemTempo = { periodo: Traduzido; titulo: Traduzido; texto: Traduzido; etiqueta: Traduzido };
export type ItemIcone = { icone: string; titulo: Traduzido; texto: Traduzido };

export type Site = {
  nome: string;
  credencial: string;
  descricao: Traduzido;
  rodape: Traduzido;
  direitos: Traduzido;
  registro: Traduzido;
  apresentacao: {
    foto: string;
    alt: Traduzido;
    selo: Traduzido;
    credenciais: Traduzido;
    texto: Traduzido;
    cartaoTitulo: Traduzido;
    cartaoTexto: Traduzido;
  };
  numeros: { numero: string; rotulo: Traduzido }[];
  especialidades: { texto: Traduzido; lista: ItemIcone[] };
  sobre: {
    titulo: Traduzido;
    destaque: Traduzido;
    texto: Traduzido;
    interesses: { nome: Traduzido }[];
    afiliacoes: { nome: Traduzido }[];
    credenciais: ItemIcone[];
  };
  formacao: { texto: Traduzido; cursos: ItemTempo[]; treinamentos: ItemTempo[] };
  experiencia: ItemTempo[];
  pesquisa: { selo: Traduzido; titulo: Traduzido; orientador: Traduzido };
  contato: { texto: Traduzido; endereco: string; mapa: string; whatsapp: string; email: string };
};

export const sitePadrao: Site = {
  nome: "Dra. Cristina Abrão",
  credencial: "MSc · CRO-DF",
  descricao: {
    pt: "Dra. Cristina S. Abrão — Ortodontista e Especialista em Harmonização Orofacial. Mais de 30 anos de experiência em Brasília, DF.",
    en: "Dr. Cristina S. Abrão — Orthodontist and specialist in Orofacial Harmonization. Over 30 years of experience in Brasília, Brazil.",
    fr: "Dre Cristina S. Abrão — Orthodontiste et spécialiste en Harmonisation Orofaciale. Plus de 30 ans d'expérience à Brasília, Brésil.",
  },
  rodape: {
    pt: "Especialista em Ortodontia e Harmonização Orofacial.\nMais de 30 anos cuidando de sorrisos em Brasília, DF.",
    en: "Specialist in Orthodontics and Orofacial Harmonization.\nOver 30 years caring for smiles in Brasília, DF.",
    fr: "Spécialiste en Orthodontie et Harmonisation Orofaciale.\nPlus de 30 ans à prendre soin des sourires à Brasília, DF.",
  },
  direitos: {
    pt: "© 2024 Dra. Cristina S. Abrão. Todos os direitos reservados.",
    en: "© 2024 Dra. Cristina S. Abrão. All rights reserved.",
    fr: "© 2024 Dra. Cristina S. Abrão. Tous droits réservés.",
  },
  registro: {
    pt: "CRO-DF · Membro desde 1993",
    en: "CRO-DF · Member since 1993",
    fr: "CRO-DF · Membre depuis 1993",
  },
  apresentacao: {
    foto: "/assets/images/cristina.jpg",
    alt: {
      pt: "Dra. Cristina Abrão — Ortodontista em Brasília",
      en: "",
      fr: "",
    },
    selo: {
      pt: "Ortodontia & Harmonização Orofacial",
      en: "Orthodontics & Orofacial Harmonization",
      fr: "Orthodontie & Harmonisation Orofaciale",
    },
    credenciais: {
      pt: "MSc · Brasília, DF · Membro CRO-DF desde 1993",
      en: "MSc · Brasília, DF · CRO-DF Member since 1993",
      fr: "MSc · Brasília, DF · Membre CRO-DF depuis 1993",
    },
    texto: {
      pt: "Mais de 30 anos transformando sorrisos com excelência científica e cuidado humano. Especialista em Ortodontia, Harmonização Orofacial e instrutora clínica de pós-graduação — comprometida com resultados duradouros e tratamentos personalizados.",
      en: "Over 30 years transforming smiles with scientific excellence and human care. Specialist in Orthodontics, Orofacial Harmonization and clinical instructor for postgraduate programs — committed to lasting results and personalized treatments.",
      fr: "Plus de 30 ans à transformer des sourires avec excellence scientifique et soin humain. Spécialiste en Orthodontie, Harmonisation Orofaciale et instructrice clinique en programmes de troisième cycle — engagée envers des résultats durables et des traitements personnalisés.",
    },
    cartaoTitulo: {
      pt: "Especialista Certificada",
      en: "Board-Certified Specialist",
      fr: "Spécialiste Certifiée",
    },
    cartaoTexto: {
      pt: "Mestrado · UnB · 3 Especializações",
      en: "MSc · UnB · 3 Specializations",
      fr: "MSc · UnB · 3 Spécialisations",
    },
  },
  numeros: [
    {
      numero: "30+",
      rotulo: {
        pt: "Anos de Experiência",
        en: "Years of Experience",
        fr: "Années d'Expérience",
      },
    },
    {
      numero: "3",
      rotulo: {
        pt: "Especializações",
        en: "Specializations",
        fr: "Spécialisations",
      },
    },
    {
      numero: "MSc",
      rotulo: {
        pt: "Mestrado · UnB",
        en: "Master's Degree · UnB",
        fr: "Master · UnB",
      },
    },
  ],
  especialidades: {
    texto: {
      pt: "Tratamentos de alto padrão, fundamentados em ciência e executados com atenção individualizada a cada paciente.",
      en: "High-standard treatments, grounded in science and delivered with individualized attention to each patient.",
      fr: "Des traitements de haut niveau, fondés sur la science et réalisés avec une attention individualisée à chaque patient.",
    },
    lista: [
      {
        icone: "ph:tooth-bold",
        titulo: {
          pt: "Ortodontia",
          en: "Orthodontics",
          fr: "Orthodontie",
        },
        texto: {
          pt: "Especialização pela UNESP e mais de 20 anos de prática clínica em Brasília. Tratamentos com aparelhos fixos e alinhadores para correção de má-oclusões, com foco em estética e funcionalidade a longo prazo.",
          en: "Specialization from UNESP and over 20 years of clinical practice in Brasília. Treatments with fixed appliances and aligners for malocclusion correction, focused on long-term aesthetics and functionality.",
          fr: "Spécialisation à l'UNESP et plus de 20 ans de pratique clinique à Brasília. Traitements avec appareils fixes et aligneurs pour la correction des malocclusions, axés sur l'esthétique et la fonctionnalité à long terme.",
        },
      },
      {
        icone: "solar:magic-stick-3-bold-duotone",
        titulo: {
          pt: "Harmonização Orofacial",
          en: "Orofacial Harmonization",
          fr: "Harmonisation Orofaciale",
        },
        texto: {
          pt: "Especialização em Harmonização Orofacial pela FACSETE (2021–2023). Procedimentos estéticos minimamente invasivos para realçar e equilibrar os traços faciais com naturalidade e segurança.",
          en: "Specialization in Orofacial Harmonization from FACSETE (2021–2023). Minimally invasive aesthetic procedures to enhance and balance facial features naturally and safely.",
          fr: "Spécialisation en Harmonisation Orofaciale à la FACSETE (2021–2023). Procédures esthétiques mini-invasives pour mettre en valeur et équilibrer les traits du visage de façon naturelle et sécurisée.",
        },
      },
      {
        icone: "solar:medal-ribbons-star-bold-duotone",
        titulo: {
          pt: "Implantodontia",
          en: "Implantology",
          fr: "Implantologie",
        },
        texto: {
          pt: "Formação complementar em Implantodontia pelo CEI (2013–2014, 240 horas). Integração com planejamento ortodôntico para resultados funcionais e estéticos completos.",
          en: "Additional training in Implantology from CEI (2013–2014, 240 hours). Integration with orthodontic planning for complete functional and aesthetic results.",
          fr: "Formation complémentaire en Implantologie au CEI (2013–2014, 240 heures). Intégration avec la planification orthodontique pour des résultats fonctionnels et esthétiques complets.",
        },
      },
    ],
  },
  sobre: {
    titulo: {
      pt: "Ciência, cuidado",
      en: "Science, care",
      fr: "Science, soin",
    },
    destaque: {
      pt: "e excelência clínica",
      en: "and clinical excellence",
      fr: "et excellence clinique",
    },
    texto: {
      pt: "Graduada em Odontologia pela Universidade Federal de Uberlândia (1993), a Dra. Cristina construiu uma trajetória marcada pela busca constante de conhecimento. Especializou-se em Ortodontia e Ortopedia Facial pela UNESP, obteve o título de Mestre pela Universidade de Brasília e, mais recentemente, concluiu a especialização em Harmonização Orofacial.\nAlém da clínica particular que mantém em Brasília desde 2004, atuou como instrutora clínica de pós-graduação em instituições como IOA, Uningá e Clínica Privada Lago Sul, formando novos especialistas em ortodontia por mais de 14 anos.",
      en: "Graduated in Dentistry from the Federal University of Uberlândia (1993), Dr. Cristina has built a career marked by a constant pursuit of knowledge. She specialized in Orthodontics and Facial Orthopedics at UNESP, earned a Master's degree from the University of Brasília, and more recently completed her specialization in Orofacial Harmonization.\nIn addition to the private practice she has maintained in Brasília since 2004, she has served as a clinical instructor for postgraduate programs at institutions including IOA, Uningá, and Clínica Privada Lago Sul, training new orthodontic specialists for over 14 years.",
      fr: "Diplômée en Odontologie de l'Université Fédérale d'Uberlândia (1993), la Dra. Cristina a construit une carrière marquée par la recherche constante de connaissances. Elle s'est spécialisée en Orthodontie et Orthopédie Faciale à l'UNESP, a obtenu un Master de l'Université de Brasília et a plus récemment complété sa spécialisation en Harmonisation Orofaciale.\nEn plus du cabinet privé qu'elle maintient à Brasília depuis 2004, elle a exercé comme instructrice clinique de programmes de troisième cycle dans des institutions telles que IOA, Uningá et Clínica Privada Lago Sul, formant de nouveaux spécialistes en orthodontie pendant plus de 14 ans.",
    },
    interesses: [
      {
        nome: {
          pt: "Ortodontia",
          en: "Orthodontics",
          fr: "Orthodontie",
        },
      },
      {
        nome: {
          pt: "Ortopedia Facial",
          en: "Facial Orthopedics",
          fr: "Orthopédie Faciale",
        },
      },
      {
        nome: {
          pt: "Harmonização Orofacial",
          en: "Orofacial Harmonization",
          fr: "Harmonisation Orofaciale",
        },
      },
      {
        nome: {
          pt: "Implantodontia",
          en: "Implantology",
          fr: "Implantologie",
        },
      },
      {
        nome: {
          pt: "Cefalometria 3D",
          en: "3D Cephalometry",
          fr: "Céphalométrie 3D",
        },
      },
      {
        nome: {
          pt: "Patologia Forense",
          en: "Forensic Pathology",
          fr: "Pathologie Légale",
        },
      },
    ],
    afiliacoes: [
      {
        nome: {
          pt: "CRO-DF — Conselho Regional de Odontologia do Distrito Federal (desde 1993)",
          en: "CRO-DF — Regional Dentistry Council of the Federal District (since 1993)",
          fr: "CRO-DF — Conseil Régional de Dentisterie du District Fédéral (depuis 1993)",
        },
      },
      {
        nome: {
          pt: "SORT — Sociedade de Ortodontia do Distrito Federal (conselheira 2000–2002)",
          en: "SORT — Orthodontic Society of the Federal District (board member 2000–2002)",
          fr: "SORT — Société d'Orthodontie du District Fédéral (conseillère 2000–2002)",
        },
      },
    ],
    credenciais: [
      {
        icone: "solar:diploma-bold-duotone",
        titulo: {
          pt: "Mestrado · UnB",
          en: "Master's Degree · UnB",
          fr: "Master · UnB",
        },
        texto: {
          pt: "Universidade de Brasília, 2015–2017\nBolsista CAPES",
          en: "University of Brasília, 2015–2017\nCAPES Scholar",
          fr: "Université de Brasília, 2015–2017\nBoursière CAPES",
        },
      },
      {
        icone: "solar:medal-ribbons-star-bold-duotone",
        titulo: {
          pt: "3 Especializações",
          en: "3 Specializations",
          fr: "3 Spécialisations",
        },
        texto: {
          pt: "Ortodontia (UNESP) · Harmonização Orofacial (FACSETE) · Implantodontia (CEI)",
          en: "Orthodontics (UNESP) · Orofacial Harmonization (FACSETE) · Implantology (CEI)",
          fr: "Orthodontie (UNESP) · Harmonisation Orofaciale (FACSETE) · Implantologie (CEI)",
        },
      },
      {
        icone: "solar:buildings-bold-duotone",
        titulo: {
          pt: "Instrutora de Pós-Graduação",
          en: "Postgraduate Clinical Instructor",
          fr: "Instructrice Clinique de Troisième Cycle",
        },
        texto: {
          pt: "IOA · Uningá · Clínica Lago Sul\n+14 anos formando especialistas",
          en: "IOA · Uningá · Lago Sul Clinic\n+14 years training specialists",
          fr: "IOA · Uningá · Clinique Lago Sul\n+14 ans à former des spécialistes",
        },
      },
      {
        icone: "solar:shield-check-bold-duotone",
        titulo: {
          pt: "Membro CRO-DF",
          en: "CRO-DF Member",
          fr: "Membre CRO-DF",
        },
        texto: {
          pt: "Conselho Regional de Odontologia\ndesde 1993",
          en: "Regional Dentistry Council\nsince 1993",
          fr: "Conseil Régional de Dentisterie\ndepuis 1993",
        },
      },
      {
        icone: "solar:clock-circle-bold-duotone",
        titulo: {
          pt: "+30 anos de experiência",
          en: "+30 years of experience",
          fr: "+30 ans d'expérience",
        },
        texto: {
          pt: "Consultório particular em Brasília\ndesde 2004",
          en: "Private practice in Brasília\nsince 2004",
          fr: "Cabinet privé à Brasília\ndepuis 2004",
        },
      },
    ],
  },
  formacao: {
    texto: {
      pt: "Uma base acadêmica sólida, construída ao longo de décadas nas melhores instituições do Brasil.",
      en: "A solid academic foundation, built over decades at Brazil's leading institutions.",
      fr: "Une solide base académique, construite au fil des décennies dans les meilleures institutions du Brésil.",
    },
    cursos: [
      {
        periodo: {
          pt: "2021 – 2023",
          en: "",
          fr: "",
        },
        titulo: {
          pt: "Especialização em Harmonização Orofacial",
          en: "Specialization in Orofacial Harmonization",
          fr: "Spécialisation en Harmonisation Orofaciale",
        },
        texto: {
          pt: "Faculdade de Sete Lagoas (FACSETE) — Uberlândia, MG",
          en: "Faculdade de Sete Lagoas (FACSETE) — Uberlândia, MG",
          fr: "Faculdade de Sete Lagoas (FACSETE) — Uberlândia, MG",
        },
        etiqueta: {
          pt: "Especialização",
          en: "Specialization",
          fr: "Spécialisation",
        },
      },
      {
        periodo: {
          pt: "2015 – 2017",
          en: "",
          fr: "",
        },
        titulo: {
          pt: "Mestrado em Odontologia",
          en: "Master's in Dentistry",
          fr: "Master en Odontologie",
        },
        texto: {
          pt: "Universidade de Brasília (UnB) — Brasília, DF\nBolsista CAPES",
          en: "University of Brasília (UnB) — Brasília, DF\nCAPES Scholar",
          fr: "Université de Brasília (UnB) — Brasília, DF\nBoursière CAPES",
        },
        etiqueta: {
          pt: "Mestrado (MSc)",
          en: "Master's Degree (MSc)",
          fr: "Master (MSc)",
        },
      },
      {
        periodo: {
          pt: "1996 – 1999",
          en: "",
          fr: "",
        },
        titulo: {
          pt: "Especialização em Ortodontia e Ortopedia Facial",
          en: "Specialization in Orthodontics and Facial Orthopedics",
          fr: "Spécialisation en Orthodontie et Orthopédie Faciale",
        },
        texto: {
          pt: "Universidade Estadual Paulista (UNESP) — Araçatuba, SP",
          en: "São Paulo State University (UNESP) — Araçatuba, SP",
          fr: "Université d'État de São Paulo (UNESP) — Araçatuba, SP",
        },
        etiqueta: {
          pt: "Especialização",
          en: "Specialization",
          fr: "Spécialisation",
        },
      },
      {
        periodo: {
          pt: "1989 – 1993",
          en: "",
          fr: "",
        },
        titulo: {
          pt: "Graduação em Odontologia",
          en: "Undergraduate Degree in Dentistry",
          fr: "Licence en Odontologie",
        },
        texto: {
          pt: "Universidade Federal de Uberlândia (UFU) — Uberlândia, MG",
          en: "Federal University of Uberlândia (UFU) — Uberlândia, MG",
          fr: "Université Fédérale d'Uberlândia (UFU) — Uberlândia, MG",
        },
        etiqueta: {
          pt: "Graduação",
          en: "Undergraduate",
          fr: "Licence",
        },
      },
    ],
    treinamentos: [
      {
        periodo: {
          pt: "2013 – 2014",
          en: "",
          fr: "",
        },
        titulo: {
          pt: "Educação Continuada em Implantodontia",
          en: "Continuing Education in Implantology",
          fr: "Formation Continue en Implantologie",
        },
        texto: {
          pt: "CEI — Centro de Ensino em Implantodontia, Brasília, DF",
          en: "CEI — Center for Implantology Education, Brasília, DF",
          fr: "CEI — Centre d'Enseignement en Implantologie, Brasília, DF",
        },
        etiqueta: {
          pt: "240 horas",
          en: "240 hours",
          fr: "240 heures",
        },
      },
      {
        periodo: {
          pt: "2004",
          en: "",
          fr: "",
        },
        titulo: {
          pt: "Patologia Forense",
          en: "Forensic Pathology",
          fr: "Pathologie Légale",
        },
        texto: {
          pt: "IBDM — Instituto Brasileiro de Direito Médico e Biodireito, Brasília, DF",
          en: "IBDM — Brazilian Institute of Medical Law and Bioethics, Brasília, DF",
          fr: "IBDM — Institut Brésilien de Droit Médical et Bioéthique, Brasília, DF",
        },
        etiqueta: {
          pt: "156 horas",
          en: "156 hours",
          fr: "156 heures",
        },
      },
      {
        periodo: {
          pt: "1996 – 1998",
          en: "",
          fr: "",
        },
        titulo: {
          pt: "Educação Continuada em Ortodontia Preventiva",
          en: "Continuing Education in Preventive Orthodontics",
          fr: "Formation Continue en Orthodontie Préventive",
        },
        texto: {
          pt: "UNESP — São Paulo, SP",
          en: "UNESP — São Paulo, SP",
          fr: "UNESP — São Paulo, SP",
        },
        etiqueta: {
          pt: "1000 horas",
          en: "1000 hours",
          fr: "1000 heures",
        },
      },
      {
        periodo: {
          pt: "1995 – 1996",
          en: "",
          fr: "",
        },
        titulo: {
          pt: "Ortodontia Preventiva e Interceptiva",
          en: "Preventive and Interceptive Orthodontics",
          fr: "Orthodontie Préventive et Interceptive",
        },
        texto: {
          pt: "UNESP — Pré-clínica e Clínica",
          en: "UNESP — Pre-clinic and Clinic",
          fr: "UNESP — Pré-clinique et Clinique",
        },
        etiqueta: {
          pt: "236 horas",
          en: "236 hours",
          fr: "236 heures",
        },
      },
    ],
  },
  experiencia: [
    {
      periodo: {
        pt: "2004 – presente",
        en: "2004 – present",
        fr: "2004 – présent",
      },
      titulo: {
        pt: "Ortodontista — Consultório Particular",
        en: "Orthodontist — Private Practice",
        fr: "Orthodontiste — Cabinet Privé",
      },
      texto: {
        pt: "Setor Sudoeste, Brasília, DF",
        en: "Setor Sudoeste, Brasília, DF",
        fr: "Setor Sudoeste, Brasília, DF",
      },
      etiqueta: {
        pt: "Atual",
        en: "Current",
        fr: "Actuel",
      },
    },
    {
      periodo: {
        pt: "2022 – 2024",
        en: "",
        fr: "",
      },
      titulo: {
        pt: "Instrutora Clínica de Pós-Graduação",
        en: "Postgraduate Clinical Instructor",
        fr: "Instructrice Clinique de Troisième Cycle",
      },
      texto: {
        pt: "IOA — Instituto de Odontologia das Américas, João Pessoa, PB\nEspecialização em Ortodontia",
        en: "IOA — Institute of Dentistry of the Americas, João Pessoa, PB\nSpecialization in Orthodontics",
        fr: "IOA — Institut d'Odontologie des Amériques, João Pessoa, PB\nSpécialisation en Orthodontie",
      },
      etiqueta: {
        pt: "",
        en: "",
        fr: "",
      },
    },
    {
      periodo: {
        pt: "2019 – 2022",
        en: "",
        fr: "",
      },
      titulo: {
        pt: "Instrutora Clínica de Pós-Graduação",
        en: "Postgraduate Clinical Instructor",
        fr: "Instructrice Clinique de Troisième Cycle",
      },
      texto: {
        pt: "IOA — Instituto de Odontologia das Américas, Brasília, DF\nEspecialização em Ortodontia",
        en: "IOA — Institute of Dentistry of the Americas, Brasília, DF\nSpecialization in Orthodontics",
        fr: "IOA — Institut d'Odontologie des Amériques, Brasília, DF\nSpécialisation en Orthodontie",
      },
      etiqueta: {
        pt: "",
        en: "",
        fr: "",
      },
    },
    {
      periodo: {
        pt: "2010 – 2015",
        en: "",
        fr: "",
      },
      titulo: {
        pt: "Instrutora Clínica de Pós-Graduação",
        en: "Postgraduate Clinical Instructor",
        fr: "Instructrice Clinique de Troisième Cycle",
      },
      texto: {
        pt: "Universidade de Maringá (Uningá) — Campus Brasília, DF\nEspecialização em Ortodontia",
        en: "University of Maringá (Uningá) — Brasília Campus, DF\nSpecialization in Orthodontics",
        fr: "Université de Maringá (Uningá) — Campus Brasília, DF\nSpécialisation en Orthodontie",
      },
      etiqueta: {
        pt: "",
        en: "",
        fr: "",
      },
    },
    {
      periodo: {
        pt: "2005 – 2019",
        en: "",
        fr: "",
      },
      titulo: {
        pt: "Instrutora Clínica de Pós-Graduação",
        en: "Postgraduate Clinical Instructor",
        fr: "Instructrice Clinique de Troisième Cycle",
      },
      texto: {
        pt: "Clínica Privada Lago Sul, Brasília, DF — Curso Modular Ertty Systems",
        en: "Lago Sul Private Clinic, Brasília, DF — Modular Course Ertty Systems",
        fr: "Clinique Privée Lago Sul, Brasília, DF — Cours Modulaire Ertty Systems",
      },
      etiqueta: {
        pt: "",
        en: "",
        fr: "",
      },
    },
    {
      periodo: {
        pt: "1999 – 2005",
        en: "",
        fr: "",
      },
      titulo: {
        pt: "Ortodontista",
        en: "Orthodontist",
        fr: "Orthodontiste",
      },
      texto: {
        pt: "IBO — Instituto Brasiliense de Odontologia, Brasília, DF",
        en: "IBO — Instituto Brasiliense de Odontologia, Brasília, DF",
        fr: "IBO — Instituto Brasiliense de Odontologia, Brasília, DF",
      },
      etiqueta: {
        pt: "",
        en: "",
        fr: "",
      },
    },
  ],
  pesquisa: {
    selo: {
      pt: "Dissertação de Mestrado · 2017",
      en: "Master's Dissertation · 2017",
      fr: "Mémoire de Master · 2017",
    },
    titulo: {
      pt: "\"Avaliação das Variáveis Cefalométricas Tridimensionais em Relação ao Tempo de Tratamento Ortodôntico\"",
      en: "\"Assessment of Three-Dimensional Cephalometric Variables in Relation to Orthodontic Treatment Time\"",
      fr: "« Évaluation des Variables Céphalométriques Tridimensionnelles en Relation au Temps de Traitement Orthodontique »",
    },
    orientador: {
      pt: "Prof. Dr. Jorge Luis Lopes Zeredo  ·  Universidade de Brasília (UnB)  ·  Brasília, DF",
      en: "Prof. Dr. Jorge Luis Lopes Zeredo  ·  University of Brasília (UnB)  ·  Brasília, DF",
      fr: "Prof. Dr. Jorge Luis Lopes Zeredo  ·  Université de Brasília (UnB)  ·  Brasília, DF",
    },
  },
  contato: {
    texto: {
      pt: "Entre em contato para agendar uma avaliação ou tirar dúvidas sobre os tratamentos disponíveis.",
      en: "Contact us to schedule an evaluation or ask about available treatments.",
      fr: "Contactez-nous pour prendre un rendez-vous d'évaluation ou poser des questions sur les traitements disponibles.",
    },
    endereco: "Setor Sudoeste Lote 3\nCentro Clínico, 4/5 Sala 234\nSudoeste/Octogonal\nBrasília – DF, 70673-416",
    mapa: "Setor Sudoeste Lote 3 Centro Clinico Brasilia DF",
    whatsapp: "5561981733211",
    email: "cristinaabrao@hotmail.com",
  },
};
