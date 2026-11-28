/* Migra360.com — Bilingual Catalog Engine, Accessibility & Form Logic */

const CONFIG = {
  brand: 'Migra360',
  domain: 'migra360.com',
  whatsappDisplay: '+1 (754) 304-9325',
  whatsappDigits: '17543049325',
  email: 'contacto@migra360.com'
};

const MODALITY_META = {
  direct: {
    badgeClass: 'badge-direct',
    es: 'Gestión directa',
    en: 'Direct management'
  },
  directConditional: {
    badgeClass: 'badge-direct',
    es: 'Gestión directa*',
    en: 'Direct management*'
  },
  recommended: {
    badgeClass: 'badge-recommended',
    es: 'Asesoría legal recomendada',
    en: 'Recommended legal counsel'
  },
  attorney: {
    badgeClass: 'badge-attorney',
    es: 'Exclusivo de abogado',
    en: 'Attorney only'
  }
};

const US_PROCEDURES = [
  {
    id: 'i-90',
    form: 'I-90',
    agency: { es: 'USCIS', en: 'USCIS' },
    name: {
      es: 'Renovación o reemplazo de residencia permanente (green card)',
      en: 'Renewal or replacement of permanent resident card (Green Card)'
    },
    modality: 'direct',
    asterisk: false
  },
  {
    id: 'n-400',
    form: 'N-400',
    agency: { es: 'USCIS', en: 'USCIS' },
    name: {
      es: 'Naturalización (ciudadanía)',
      en: 'Naturalization (U.S. citizenship)'
    },
    modality: 'directConditional',
    asterisk: true
  },
  {
    id: 'i-751',
    form: 'I-751',
    agency: { es: 'USCIS', en: 'USCIS' },
    name: {
      es: 'Remoción de condiciones de residencia por matrimonio',
      en: 'Removal of conditions on residence through marriage'
    },
    modality: 'directConditional',
    asterisk: true
  },
  {
    id: 'i-765',
    form: 'I-765',
    agency: { es: 'USCIS', en: 'USCIS' },
    name: {
      es: 'Permiso de trabajo (renovación)',
      en: 'Employment authorization (renewal)'
    },
    modality: 'direct',
    asterisk: false
  },
  {
    id: 'i-539',
    form: 'I-539',
    agency: { es: 'USCIS', en: 'USCIS' },
    name: {
      es: 'Extensión o cambio de estatus de no inmigrante',
      en: 'Extension or change of nonimmigrant status'
    },
    modality: 'direct',
    asterisk: false
  },
  {
    id: 'i-131',
    form: 'I-131',
    agency: { es: 'USCIS', en: 'USCIS' },
    name: {
      es: 'Documento de viaje o permiso de reingreso',
      en: 'Travel document or reentry permit'
    },
    modality: 'direct',
    asterisk: false
  },
  {
    id: 'i-130',
    form: 'I-130',
    agency: { es: 'USCIS', en: 'USCIS' },
    name: {
      es: 'Petición de familiar extranjero',
      en: 'Petition for alien relative'
    },
    modality: 'directConditional',
    asterisk: true
  },
  {
    id: 'i-485',
    form: 'I-485',
    agency: { es: 'USCIS', en: 'USCIS' },
    name: {
      es: 'Ajuste de estatus a residente permanente',
      en: 'Adjustment of status to permanent resident'
    },
    modality: 'recommended',
    asterisk: false
  },
  {
    id: 'n-600',
    form: 'N-600',
    agency: { es: 'USCIS', en: 'USCIS' },
    name: {
      es: 'Certificado de ciudadanía para hijos',
      en: 'Certificate of citizenship for children'
    },
    modality: 'direct',
    asterisk: false
  },
  {
    id: 'i-912',
    form: 'I-912',
    agency: { es: 'USCIS', en: 'USCIS' },
    name: {
      es: 'Solicitud de exención de tarifas',
      en: 'Request for fee waiver'
    },
    modality: 'direct',
    asterisk: false
  },
  {
    id: 'ar-11',
    form: 'AR-11',
    agency: { es: 'USCIS', en: 'USCIS' },
    name: {
      es: 'Cambio de dirección',
      en: 'Alien change of address'
    },
    modality: 'direct',
    asterisk: false
  },
  {
    id: 'g-639',
    form: 'G-639',
    agency: { es: 'USCIS', en: 'USCIS' },
    name: {
      es: 'Solicitud de expediente (FOIA)',
      en: 'Freedom of Information / Privacy Act request (FOIA)'
    },
    modality: 'direct',
    asterisk: false
  },
  {
    id: 'ds-11-82',
    form: 'DS-11 / DS-82',
    agency: { es: 'Departamento de Estado', en: 'Department of State' },
    name: {
      es: 'Pasaporte estadounidense',
      en: 'U.S. passport'
    },
    modality: 'direct',
    asterisk: false
  },
  {
    id: 'asilo-eoir',
    form: 'Varios',
    agency: { es: 'USCIS / EOIR', en: 'USCIS / EOIR' },
    name: {
      es: 'Asilo, procesos en corte de inmigración y perdones migratorios',
      en: 'Asylum, immigration court proceedings, and waivers'
    },
    modality: 'attorney',
    asterisk: false
  }
];

const US_VISAS = [
  {
    id: 'eb-2',
    code: 'EB-2',
    checklistKey: 'eb2',
    category: { es: 'Inmigrante', en: 'Immigrant' },
    description: {
      es: 'Residencia permanente para profesionales con título avanzado o habilidad excepcional. Con oferta de empleo o mediante exención por interés nacional (NIW).',
      en: 'Permanent residence for professionals holding an advanced degree or exceptional ability. Through a job offer or National Interest Waiver (NIW).'
    },
    modality: 'recommended'
  },
  {
    id: 'o-1',
    code: 'O-1',
    checklistKey: 'o1',
    category: { es: 'No inmigrante', en: 'Nonimmigrant' },
    description: {
      es: 'Trabajo temporal para personas con habilidad extraordinaria. Requiere un empleador o agente en los Estados Unidos.',
      en: 'Temporary work for individuals with extraordinary ability. Requires a U.S. employer or agent.'
    },
    modality: 'recommended'
  },
  {
    id: 'h-1b',
    code: 'H-1B',
    checklistKey: 'h1b',
    category: { es: 'No inmigrante', en: 'Nonimmigrant' },
    description: {
      es: 'Trabajo en ocupaciones especializadas. Presentada por el empleador, sujeta a sorteo anual.',
      en: 'Employment in specialty occupations. Filed by the employer and subject to an annual lottery.'
    },
    modality: 'recommended'
  },
  {
    id: 'f-1',
    code: 'F-1',
    checklistKey: 'f1',
    category: { es: 'No inmigrante', en: 'Nonimmigrant' },
    description: {
      es: 'Estudios académicos o de idiomas en una institución certificada.',
      en: 'Academic or language studies at a certified educational institution.'
    },
    modality: 'direct'
  },
  {
    id: 'b1-b2',
    code: 'B-1/B-2',
    checklistKey: 'b1b2',
    category: { es: 'No inmigrante', en: 'Nonimmigrant' },
    description: {
      es: 'Viajes de negocios y turismo.',
      en: 'Business and tourism travel.'
    },
    modality: 'direct'
  },
  {
    id: 'esta',
    code: 'ESTA',
    checklistKey: 'esta',
    category: { es: 'Exención de visa', en: 'Visa Waiver' },
    description: {
      es: 'Autorización de viaje para ciudadanos de países del Programa de Exención de Visas.',
      en: 'Travel authorization for citizens of Visa Waiver Program countries.'
    },
    modality: 'direct'
  }
];

const OTHER_COUNTRIES = [
  {
    id: 'canada',
    country: { es: 'Canadá', en: 'Canada' },
    procedures: {
      es: 'eTA, visa de visitante, permiso de estudio',
      en: 'eTA, visitor visa, study permit'
    },
    modality: 'direct'
  },
  {
    id: 'uk',
    country: { es: 'Reino Unido', en: 'United Kingdom' },
    procedures: {
      es: 'ETA, visa de visitante, visa de estudiante',
      en: 'ETA, visitor visa, student visa'
    },
    modality: 'direct'
  },
  {
    id: 'schengen',
    country: { es: 'Espacio Schengen', en: 'Schengen Area' },
    procedures: {
      es: 'Visa de corta estancia; ETIAS a partir de su entrada en vigor',
      en: 'Short-stay visa; ETIAS upon entry into force'
    },
    modality: 'direct'
  },
  {
    id: 'spain',
    country: { es: 'España', en: 'Spain' },
    procedures: {
      es: 'Visa de estudiante',
      en: 'Student visa'
    },
    modality: 'direct'
  },
  {
    id: 'australia',
    country: { es: 'Australia', en: 'Australia' },
    procedures: {
      es: 'Visa de estudiante',
      en: 'Student visa'
    },
    modality: 'direct'
  },
  {
    id: 'origin',
    country: { es: 'País de origen del solicitante', en: 'Applicant country of origin' },
    procedures: {
      es: 'Pasaportes y registros consulares',
      en: 'Passports and consular records'
    },
    modality: 'direct'
  }
];

const CHECKLISTS = {
  general: {
    es: [
      'Pasaporte vigente, con validez mínima de seis meses',
      'Fotografía tamaño pasaporte (2 x 2 pulgadas)',
      'Acta de nacimiento; acta de matrimonio, cuando aplique',
      'Traducción certificada al inglés de todo documento en otro idioma',
      'Comprobante de pago de tarifas'
    ],
    en: [
      'Valid passport with at least six months remaining validity',
      'Passport-size photograph (2 x 2 inches)',
      'Birth certificate; marriage certificate, when applicable',
      'Certified English translation of any document in another language',
      'Proof of fee payment'
    ]
  },
  eb2: {
    tabLabel: { es: '5.2 EB-2 (I-140)', en: '5.2 EB-2 (Form I-140)' },
    title: { es: 'EB-2 (Formulario I-140)', en: 'EB-2 (Form I-140)' },
    modality: 'recommended',
    items: {
      es: [
        'Título de maestría o superior, o licenciatura con cinco años de experiencia progresiva',
        'Evaluación de equivalencia de títulos extranjeros',
        'Cartas de empleadores con cargos, fechas y funciones',
        'Con oferta de empleo: certificación laboral PERM aprobada y oferta de trabajo',
        'Exención por interés nacional (NIW): descripción del proyecto propuesto, cartas de expertos, publicaciones, citas, patentes, premios, contratos y evidencia de impacto, conforme a los tres criterios de Matter of Dhanasar',
        'Etapa posterior: Formulario I-485 o proceso consular, examen médico (I-693) y declaración de apoyo económico, cuando aplique'
      ],
      en: [
        'Master’s degree or higher, or bachelor’s degree with five years of progressive experience',
        'Foreign degree equivalency evaluation',
        'Employer verification letters detailing job titles, dates, and duties',
        'With job offer: approved PERM labor certification and formal job offer',
        'National Interest Waiver (NIW): proposed endeavor description, expert letters, publications, citations, patents, awards, contracts, and impact evidence under the three Matter of Dhanasar prongs',
        'Subsequent stage: Form I-485 or consular processing, medical exam (I-693), and affidavit of support, when applicable'
      ]
    }
  },
  o1: {
    tabLabel: { es: '5.3 O-1 (I-129)', en: '5.3 O-1 (Form I-129)' },
    title: { es: 'O-1 (Formulario I-129)', en: 'O-1 (Form I-129)' },
    modality: 'recommended',
    items: {
      es: [
        'Petición presentada por un empleador o agente en los Estados Unidos',
        'Carta de consulta de un grupo de pares o sindicato del sector',
        'Contrato o itinerario de actividades',
        'Evidencia de al menos tres criterios: premios, membresías selectivas, publicaciones sobre el solicitante, participación como jurado, contribuciones originales, autoría académica, función crítica en organizaciones de prestigio o remuneración elevada',
        'Cartas de expertos independientes'
      ],
      en: [
        'Petition filed by a U.S. employer or agent',
        'Written consultation letter from a peer group or labor union',
        'Employment contract or itinerary of activities',
        'Evidence meeting at least three criteria: awards, selective memberships, published material about the applicant, judging others’ work, original contributions, scholarly authorship, critical role in distinguished organizations, or high remuneration',
        'Advisory letters from independent experts'
      ]
    }
  },
  f1: {
    tabLabel: { es: '5.4 F-1 (Estudiante)', en: '5.4 F-1 (Student)' },
    title: { es: 'F-1 (Estudiante)', en: 'F-1 (Student)' },
    modality: 'direct',
    highlightIndex: 7,
    items: {
      es: [
        'Formulario I-20 emitido por la institución educativa',
        'Carta de admisión',
        'Prueba de solvencia económica: estados de cuenta, becas o carta de patrocinio',
        'Recibo de pago SEVIS (I-901)',
        'Confirmación del Formulario DS-160',
        'Certificados académicos y examen de idioma (TOEFL o IELTS), cuando se requiera',
        'Prueba de vínculos con el país de residencia',
        'Perfiles de redes sociales en modo público (requisito para visas F y J desde junio de 2025)'
      ],
      en: [
        'Form I-20 issued by the educational institution',
        'Official admission letter',
        'Proof of financial solvency: bank statements, scholarships, or sponsorship letter',
        'SEVIS (I-901) payment receipt',
        'Form DS-160 confirmation page',
        'Academic transcripts and language proficiency exam (TOEFL or IELTS), when required',
        'Evidence of strong ties to country of residence',
        'Social media profiles set to public mode (requirement for F and J visas since June 2025)'
      ]
    }
  },
  b1b2: {
    tabLabel: { es: '5.5 B-1/B-2', en: '5.5 B-1/B-2' },
    title: { es: 'B-1/B-2 (Negocios y turismo)', en: 'B-1/B-2 (Business & Tourism)' },
    modality: 'direct',
    items: {
      es: [
        'Confirmación del Formulario DS-160 y cita consular',
        'Prueba de solvencia económica',
        'Constancia laboral o documentación de negocio propio',
        'Itinerario de viaje',
        'Prueba de vínculos con el país de residencia'
      ],
      en: [
        'Form DS-160 confirmation and consular appointment notice',
        'Proof of financial solvency',
        'Employment verification letter or business ownership documentation',
        'Travel itinerary',
        'Evidence of strong ties to country of residence'
      ]
    }
  },
  h1b: {
    tabLabel: { es: '5.6 H-1B', en: '5.6 H-1B' },
    title: { es: 'H-1B', en: 'H-1B' },
    modality: 'recommended',
    items: {
      es: [
        'Oferta de empleo de un empleador en los Estados Unidos',
        'Labor Condition Application (LCA) aprobada',
        'Título universitario o equivalencia',
        'Registro en el sorteo anual, realizado por el empleador'
      ],
      en: [
        'Job offer from a U.S. employer',
        'Approved Labor Condition Application (LCA)',
        'University degree or foreign equivalent evaluation',
        'Annual lottery registration submitted by the employer'
      ]
    }
  },
  esta: {
    tabLabel: { es: 'ESTA', en: 'ESTA' },
    title: { es: 'ESTA (Programa de Exención de Visas)', en: 'ESTA (Visa Waiver Program)' },
    modality: 'direct',
    items: {
      es: [
        'Pasaporte electrónico vigente emitido por un país miembro del Programa de Exención de Visas',
        'Datos de contacto, itinerario inicial y domicilio de estancia en EE. UU.',
        'Confirmación de elegibilidad y pago de la tarifa oficial de autorización electrónica'
      ],
      en: [
        'Valid electronic passport issued by a Visa Waiver Program member country',
        'Contact details, initial travel itinerary, and U.S. stay address',
        'Eligibility screening and payment of the official electronic authorization fee'
      ]
    }
  }
};

const FEES = [
  {
    concept: {
      es: 'Solicitud de visa de no inmigrante (MRV)',
      en: 'Nonimmigrant visa application fee (MRV)'
    },
    amount: '$185 USD',
    appliesTo: {
      es: 'F-1, B-1/B-2 y otras',
      en: 'F-1, B-1/B-2, and others'
    }
  },
  {
    concept: {
      es: 'Tarifa SEVIS (I-901)',
      en: 'SEVIS Fee (I-901)'
    },
    amount: '$350 USD',
    appliesTo: {
      es: 'F-1 y J-1',
      en: 'F-1 and J-1'
    }
  },
  {
    concept: {
      es: 'Visa Integrity Fee (cobrada al aprobarse la visa)',
      en: 'Visa Integrity Fee (charged upon visa approval)'
    },
    amount: '$250 USD',
    appliesTo: {
      es: 'Visas de no inmigrante',
      en: 'Nonimmigrant visas'
    }
  }
];

const LEGAL_PROVISIONS = [
  {
    aspect: { es: 'Naturaleza del servicio', en: 'Nature of service' },
    provision: {
      es: 'Servicio privado de información y preparación de documentos. No constituye asesoría legal.',
      en: 'Private information and document preparation service. Does not constitute legal advice.'
    }
  },
  {
    aspect: { es: 'Afiliación', en: 'Affiliation' },
    provision: {
      es: 'Sin afiliación con USCIS, el Departamento de Estado ni ninguna agencia gubernamental.',
      en: 'Not affiliated with USCIS, the Department of State, or any government agency.'
    }
  },
  {
    aspect: { es: 'Formularios oficiales', en: 'Official forms' },
    provision: {
      es: 'Gratuitos en uscis.gov y travel.state.gov. El cobro corresponde al servicio de preparación o revisión, no al formulario.',
      en: 'Free at uscis.gov and travel.state.gov. Fees charged correspond to preparation or review services, not the form itself.'
    }
  },
  {
    aspect: { es: 'Asesoría legal', en: 'Legal advice' },
    provision: {
      es: 'Reservada a abogados y representantes acreditados por el Departamento de Justicia.',
      en: 'Reserved exclusively for immigration attorneys and Department of Justice accredited representatives.'
    }
  },
  {
    aspect: { es: 'Datos personales', en: 'Personal data' },
    provision: {
      es: 'Manejo confidencial de documentos de identidad y estatus migratorio.',
      en: 'Confidential handling of identity documents and immigration status records.'
    }
  }
];

const UI_TEXT = {
  es: {
    skipLink: 'Saltar al contenido principal',
    searchLabel: 'Buscar trámite o formulario',
    modDirectTitle: 'Gestión directa',
    modRecommendedTitle: 'Asesoría legal recomendada',
    modAttorneyTitle: 'Exclusivo de abogado',
    docTitle: 'Migra360.com | Catálogo de Servicios Migratorios y Preparación Documental',
    metaDesc: 'Información clara y preparación de documentos para trámites migratorios en Estados Unidos y destinos internacionales. Servicio bilingüe español e inglés.',
    topNotice: 'Servicio privado de información y preparación documental · Sin afiliación con USCIS ni agencias de gobierno.',
    brandSub: 'Preparación Documental · ES / EN',
    navUS: 'Trámites EE. UU.',
    navVisas: 'Visas EE. UU.',
    navCountries: 'Otros Países',
    navChecklists: 'Requisitos',
    navFees: 'Tarifas',
    navLegal: 'Aviso Legal',
    navCTA: 'Evaluar caso',
    menuBtn: 'Menú',
    heroEyebrow: 'Servicio bilingüe ES · EN | Residentes en EE. UU. y solicitantes en el exterior',
    heroTitle: 'Información y preparación documental para tus trámites migratorios.',
    heroLead: 'Dirigido a hispanohablantes residentes en Estados Unidos y a personas en el exterior que buscan una visa de estudio, trabajo o turismo. Cada trámite se clasifica según el nivel de intervención legal requerido.',
    heroBtnCatalog: 'Explorar catálogo completo',
    heroBtnWhatsapp: 'WhatsApp +1 (754) 304-9325',
    metric1Label: 'Trámites en EE. UU. (USCIS / Dept. de Estado / EOIR)',
    metric2Label: 'Categorías de Visas EE. UU.',
    metric3Label: 'Destinos y gestiones internacionales',
    metric4Label: 'Idiomas de atención y contenido',
    triageTitle: 'Clasificación por nivel de intervención legal',
    triageSub: 'Transparencia previa antes de iniciar cualquier preparación o referencia:',
    modDirectDesc: 'El solicitante puede preparar y presentar el trámite por su cuenta.',
    modRecommendedDesc: 'El trámite admite presentación directa, pero la complejidad del caso justifica la intervención de un abogado.',
    modAttorneyDesc: 'El servicio se limita a información general y referencia a un abogado o representante acreditado.',
    sec2Kicker: 'Sección 2 · Estados Unidos',
    sec2Title: 'Trámites en los Estados Unidos',
    sec2Desc: 'Consulta los 14 procedimientos principales ante USCIS, Departamento de Estado y EOIR. Filtra por código de formulario, palabra clave o modalidad legal.',
    searchPlaceholder: 'Buscar trámite o formulario (ej. N-400, I-130, Green Card, FOIA, DS-11)...',
    filterAll: 'Todos',
    asteriskToggleLabel: 'Activar si el caso presenta antecedentes penales, deportaciones previas, permanencia irregular o ausencias prolongadas del país (*)',
    asteriskNoteOff: 'Regla del asterisco (*): actualmente mostrando N-400, I-751 e I-130 como Gestión directa*.',
    asteriskNoteOn: 'Regla del asterisco (*) activada: N-400, I-751 e I-130 pasan automáticamente a Asesoría legal recomendada.',
    usTableCaption: 'Catálogo de trámites migratorios y pasaporte en los Estados Unidos',
    thProcedure: 'Trámite',
    thForm: 'Formulario',
    thAgency: 'Entidad',
    thModality: 'Modalidad',
    thAction: 'Gestión',
    btnEvaluate: 'Evaluar',
    tableEmpty: 'No encontramos trámites que coincidan con tu búsqueda o filtro. Prueba con otro formulario o limpia el filtro.',
    usFootnote: '* Aplica a casos sin antecedentes penales, deportaciones previas, permanencia irregular ni ausencias prolongadas del país. En caso contrario, la modalidad pasa a asesoría legal recomendada.',
    sec3Kicker: 'Sección 3 · Visas hacia EE. UU.',
    sec3Title: 'Visas de los Estados Unidos',
    sec3Desc: 'Revisa la categoría, alcance y nivel de intervención legal de cada visa. Abre el checklist documental exacto o inicia tu evaluación directa.',
    btnViewChecklist: 'Ver checklist',
    sec4Kicker: 'Sección 4 · Alcance Global 360',
    sec4Title: 'Trámites en otros países y gestiones consulares',
    sec4Desc: 'Además de Estados Unidos, brindamos preparación e información documental para estos 6 destinos y trámites consulares.',
    countriesCaption: 'Trámites migratorios en otros países y país de origen',
    thCountry: 'País o zona',
    thProcedures: 'Trámites',
    sec5Kicker: 'Sección 5 · Requisitos Documentales',
    sec5Title: 'Checklists de documentos generales y por tipo de visa',
    sec5Desc: 'Los documentos generales se exigen en la mayoría de los trámites. Los listados por visa son adicionales a estos.',
    genDocsTitle: '5.1 Documentos generales (Base común)',
    genDocsSub: 'Aplica como base documental previa para la mayoría de solicitudes migratorias y visados.',
    copyChecklistBtn: 'Copiar checklist actual',
    copiedText: '¡Checklist copiado!',
    sendChecklistWa: 'Enviar por WhatsApp',
    modalOpenHint: 'También puedes abrir cada checklist en ventana rápida desde cualquier tarjeta de visa.',
    modalTitleSuffix: 'Requisitos documentales',
    modalGeneralHeading: '5.1 Documentos generales (aplicables)',
    modalSpecificHeading: 'Requisitos específicos del trámite',
    modalCloseBtn: 'Cerrar',
    modalEvaluateBtn: 'Evaluar esta visa ahora',
    sec6Kicker: 'Sección 6 · Tarifas de Referencia',
    sec6Title: 'Tarifas oficiales vigentes a noviembre de 2026',
    sec6Desc: 'Valores gubernamentales de referencia. Las tarifas oficiales se pagan directamente ante las agencias correspondientes.',
    feesCaption: 'Tarifas de referencia USCIS y Departamento de Estado (noviembre 2026)',
    thConcept: 'Concepto',
    thAmount: 'Monto (USD)',
    thApplies: 'Aplica a',
    feesCalloutTitle: 'Verificación oficial obligatoria',
    feesCalloutBody: 'Montos vigentes a noviembre de 2026. Las tarifas de USCIS y del Departamento de Estado se actualizan periódicamente y deben confirmarse en uscis.gov y travel.state.gov.',
    sec7Kicker: 'Evaluación y Contacto Directo',
    sec7Title: 'Solicita revisión documental o referencia para tu caso',
    sec7Desc: 'Completa tus datos y selecciona el trámite. Clasificamos la modalidad aplicable al instante y preparamos tu resumen directo hacia nuestro canal oficial de WhatsApp.',
    lblName: 'Nombre completo',
    hintName: 'Tal como aparece en tu pasaporte o documento de identidad.',
    errName: 'Ingresa tu nombre completo (mínimo 2 caracteres).',
    lblEmail: 'Correo electrónico',
    hintEmail: 'Formato: nombre@correo.com',
    errEmail: 'Ingresa un correo electrónico válido con formato nombre@correo.com.',
    lblPhone: 'Teléfono / WhatsApp',
    hintPhone: 'Incluye código de país, ejemplo: +1 754 304 9325',
    errPhone: 'Ingresa un número de teléfono válido (entre 7 y 22 dígitos o signos).',
    lblService: 'Trámite, visa o país de interés',
    hintService: 'Elige una opción del catálogo para calcular automáticamente la modalidad.',
    errService: 'Selecciona un trámite, visa o país de la lista.',
    selectDefault: '— Selecciona una opción —',
    optGroupUS: 'Trámites en los Estados Unidos',
    optGroupVisas: 'Visas de los Estados Unidos',
    optGroupCountries: 'Otros Países y Consulares',
    lblFormAsterisk: 'Mi caso incluye antecedentes penales, deportaciones previas, permanencia irregular o ausencias prolongadas del país (*)',
    lblNotes: 'País actual y detalles breves del caso (opcional)',
    hintNotes: 'Indica tu ciudad/país actual y fecha estimada de viaje o renovación.',
    lblConsent: 'Confirmo que he leído el aviso legal: Migra360 es un servicio privado de información y preparación de documentos, no un bufete de abogados ni una agencia gubernamental.',
    errConsent: 'Debes confirmar la lectura del aviso legal antes de continuar.',
    liveModalityLabel: 'Modalidad detectada para tu caso',
    liveModalityDefault: 'Selecciona un trámite arriba para ver si aplica a Gestión directa, Asesoría legal recomendada o Exclusivo de abogado.',
    submitBtn: 'Enviar solicitud por WhatsApp (+1 754 304-9325)',
    resetBtn: 'Limpiar formulario',
    resultTitle: 'Resumen generado y listo para enviar',
    resultDesc: 'Si la ventana de WhatsApp no se abrió automáticamente, usa los botones directos aquí abajo:',
    resultWaBtn: 'Abrir WhatsApp ahora',
    resultMailBtn: 'Enviar por correo (contacto@migra360.com)',
    sidebarContactTitle: 'Canales Oficiales Migra360',
    sidebarContactDesc: 'Atención bilingüe para residentes en Estados Unidos y solicitantes en el exterior.',
    lblWaChannel: 'WhatsApp Directo',
    lblEmailChannel: 'Correo de Contacto',
    lblDomainChannel: 'Portal Oficial',
    sidebarHoursTitle: '¿Qué incluye nuestra preparación?',
    sidebarHoursList: [
      'Revisión de lista documental general y específica según tu trámite.',
      'Organización ordenada de evidencias y formularios sin errores de captura.',
      'Clasificación transparente de cuándo requieres abogado de inmigración.'
    ],
    sec8Kicker: 'Sección 7 · Marco Legal y Aviso',
    sec8Title: 'Transparencia regulatoria y alcance de nuestros servicios',
    sec8Desc: 'Operamos bajo reglas estrictas de claridad institucional y respeto a la representación legal reservada a profesionales acreditados.',
    legalCaption: 'Disposiciones legales de Migra360',
    thAspect: 'Aspecto',
    thProvision: 'Disposición',
    legalBoxTitle: 'Texto del aviso legal',
    legalNoticeText: 'Migra360 es un servicio privado de información y preparación de documentos. No somos un bufete de abogados ni estamos afiliados a USCIS ni a ninguna agencia del gobierno. No ofrecemos asesoría legal. Los formularios oficiales son gratuitos en uscis.gov. Si su caso es complejo, consulte con un abogado de inmigración o un representante acreditado.',
    footerSummary: 'Plataforma bilingüe de información y preparación documental para trámites migratorios en EE. UU. y destinos globales.',
    footerNavTitle: 'Catálogo',
    footerContactTitle: 'Contacto y Cumplimiento',
    footerRights: '© 2026 Migra360.com. Todos los derechos reservados.',
    footerGovLinks: 'Formularios gratuitos en uscis.gov · travel.state.gov',
    waFloatLabel: 'WhatsApp Directo',
    chatToggleLabel: 'Asistente 360',
    chatTitle: 'Asistente Migra360',
    chatSubtitle: 'Base de datos oficial activa · ES / EN',
    chatInputLabel: 'Escribe tu pregunta migratoria',
    chatInputPlaceholder: 'Ej: N-400, EB-2, F-1, Canadá, tarifas...',
    chatSendBtn: 'Enviar',
    chatFooterWa: 'Hablar con un asesor en WhatsApp (+1 754 304-9325) ↗',
    waDefaultGreeting: 'Hola Migra360.com, vengo del sitio web y necesito orientación sobre un trámite migratorio.',
    chatWelcome: 'Hola, soy el Asistente de Migra360 conectado a nuestra base de datos oficial. Pregúntame por cualquier formulario (N-400, I-90, I-130, I-485), visa (EB-2, O-1, H-1B, F-1, B-1/B-2, ESTA), país (Canadá, Reino Unido, Schengen, España, Australia), requisitos documentales o tarifas.',
    chatEvaluateAction: 'Pre-llenar formulario',
    chatChecklistAction: 'Ver checklist',
    chatContinueWa: 'Continuar en WhatsApp ↗'
  },
  en: {
    skipLink: 'Skip to main content',
    searchLabel: 'Search procedure or form',
    modDirectTitle: 'Direct management',
    modRecommendedTitle: 'Recommended legal counsel',
    modAttorneyTitle: 'Attorney only',
    docTitle: 'Migra360.com | Immigration Services Catalog & Document Preparation',
    metaDesc: 'Clear guidance and document preparation for U.S. and international immigration procedures. Bilingual English and Spanish service.',
    topNotice: 'Private information & document preparation service · Not affiliated with USCIS or any government agency.',
    brandSub: 'Document Preparation · ES / EN',
    navUS: 'U.S. Procedures',
    navVisas: 'U.S. Visas',
    navCountries: 'Other Countries',
    navChecklists: 'Checklists',
    navFees: 'Fees',
    navLegal: 'Legal Notice',
    navCTA: 'Evaluate Case',
    menuBtn: 'Menu',
    heroEyebrow: 'Bilingual Service ES · EN | U.S. Residents & International Applicants',
    heroTitle: 'Clear guidance and document preparation for your immigration procedures.',
    heroLead: 'Designed for Spanish-speaking residents in the United States and applicants abroad seeking a study, work, or tourist visa. Every procedure is classified according to the level of legal intervention required.',
    heroBtnCatalog: 'Explore full catalog',
    heroBtnWhatsapp: 'WhatsApp +1 (754) 304-9325',
    metric1Label: 'U.S. Procedures (USCIS / Dept. of State / EOIR)',
    metric2Label: 'U.S. Visa Categories',
    metric3Label: 'International Destinations & Consular Filings',
    metric4Label: 'Bilingual service & content',
    triageTitle: 'Classification by level of legal intervention',
    triageSub: 'Clear upfront triage before starting document preparation or referral:',
    modDirectDesc: 'The applicant may prepare and submit the filing on their own.',
    modRecommendedDesc: 'Direct filing is permitted, but case complexity justifies attorney involvement.',
    modAttorneyDesc: 'Service is limited to general information and referral to an attorney or accredited representative.',
    sec2Kicker: 'Section 2 · United States',
    sec2Title: 'Procedures in the United States',
    sec2Desc: 'Review the 14 core filings before USCIS, the Department of State, and EOIR. Filter by form code, keyword, or legal modality.',
    searchPlaceholder: 'Search procedure or form (e.g. N-400, I-130, Green Card, FOIA, DS-11)...',
    filterAll: 'All',
    asteriskToggleLabel: 'Enable if the case involves criminal history, prior deportations, unlawful presence, or prolonged absences from the U.S. (*)',
    asteriskNoteOff: 'Asterisk rule (*): currently displaying N-400, I-751, and I-130 as Direct management*.',
    asteriskNoteOn: 'Asterisk rule (*) active: N-400, I-751, and I-130 automatically switch to Recommended legal counsel.',
    usTableCaption: 'Catalog of U.S. immigration and passport procedures',
    thProcedure: 'Procedure',
    thForm: 'Form',
    thAgency: 'Agency',
    thModality: 'Modality',
    thAction: 'Action',
    btnEvaluate: 'Evaluate',
    tableEmpty: 'No procedures match your search or filter. Try another form code or clear your filter.',
    usFootnote: '* Applies to cases without criminal records, prior deportations, unlawful presence, or prolonged absences from the country. Otherwise, the modality changes to recommended legal counsel.',
    sec3Kicker: 'Section 3 · U.S. Visas',
    sec3Title: 'United States Visas',
    sec3Desc: 'Inspect category, scope, and legal modality for each visa type. Open the exact document checklist or request a case evaluation.',
    btnViewChecklist: 'View checklist',
    sec4Kicker: 'Section 4 · Global 360 Scope',
    sec4Title: 'Procedures in other countries & consular records',
    sec4Desc: 'Beyond the United States, we provide document preparation and guidance for these 6 international destinations and consular filings.',
    countriesCaption: 'Immigration procedures in other countries and applicant country of origin',
    thCountry: 'Country or zone',
    thProcedures: 'Procedures',
    sec5Kicker: 'Section 5 · Document Requirements',
    sec5Title: 'General and visa-specific document checklists',
    sec5Desc: 'General documents are required for most filings. Visa-specific lists apply in addition to the general checklist.',
    genDocsTitle: '5.1 General Documents (Common Baseline)',
    genDocsSub: 'Applies as the baseline documentary set for most immigration filings and visas.',
    copyChecklistBtn: 'Copy current checklist',
    copiedText: 'Checklist copied!',
    sendChecklistWa: 'Send via WhatsApp',
    modalOpenHint: 'You can also open any visa checklist in a quick modal window from the U.S. Visas cards.',
    modalTitleSuffix: 'Document Requirements',
    modalGeneralHeading: '5.1 General Documents (applicable)',
    modalSpecificHeading: 'Visa-specific requirements',
    modalCloseBtn: 'Close',
    modalEvaluateBtn: 'Evaluate this visa now',
    sec6Kicker: 'Section 6 · Reference Fees',
    sec6Title: 'Official reference fees as of November 2026',
    sec6Desc: 'Government reference amounts. Official filing fees are paid directly to the respective agencies.',
    feesCaption: 'USCIS and Department of State reference fees (November 2026)',
    thConcept: 'Fee Concept',
    thAmount: 'Amount (USD)',
    thApplies: 'Applies to',
    feesCalloutTitle: 'Mandatory official verification',
    feesCalloutBody: 'Amounts valid as of November 2026. USCIS and Department of State fees are updated periodically and must be confirmed at uscis.gov and travel.state.gov.',
    sec7Kicker: 'Case Evaluation & Direct Contact',
    sec7Title: 'Request document review or attorney referral for your case',
    sec7Desc: 'Complete your contact information and select your filing. We calculate the applicable modality live and prepare your summary directly for WhatsApp.',
    lblName: 'Full name',
    hintName: 'Exactly as shown on your passport or government ID.',
    errName: 'Please enter your full name (at least 2 characters).',
    lblEmail: 'Email address',
    hintEmail: 'Format: name@example.com',
    errEmail: 'Enter a valid email address in the format name@example.com.',
    lblPhone: 'Phone / WhatsApp',
    hintPhone: 'Include country code, e.g. +1 754 304 9325',
    errPhone: 'Enter a valid phone number (7 to 22 digits or phone characters).',
    lblService: 'Procedure, visa, or country of interest',
    hintService: 'Choose an item from the catalog to automatically detect the modality.',
    errService: 'Please select a procedure, visa, or country from the list.',
    selectDefault: '— Select an option —',
    optGroupUS: 'United States Procedures',
    optGroupVisas: 'United States Visas',
    optGroupCountries: 'Other Countries & Consular',
    lblFormAsterisk: 'My case involves criminal history, prior deportations, unlawful presence, or prolonged absences (*)',
    lblNotes: 'Current country & brief case notes (optional)',
    hintNotes: 'Share your current city/country and target travel or filing timeline.',
    lblConsent: 'I confirm I have read the legal notice: Migra360 is a private information and document preparation service, not a law firm or government agency.',
    errConsent: 'You must acknowledge the legal notice before submitting.',
    liveModalityLabel: 'Detected modality for your case',
    liveModalityDefault: 'Select a procedure above to see if Direct management, Recommended legal counsel, or Attorney only applies.',
    submitBtn: 'Send request via WhatsApp (+1 754 304-9325)',
    resetBtn: 'Reset form',
    resultTitle: 'Summary generated and ready to send',
    resultDesc: 'If WhatsApp did not open automatically, use the direct options below:',
    resultWaBtn: 'Open WhatsApp now',
    resultMailBtn: 'Send via Email (contacto@migra360.com)',
    sidebarContactTitle: 'Official Migra360 Channels',
    sidebarContactDesc: 'Bilingual support for U.S. residents and international applicants.',
    lblWaChannel: 'Direct WhatsApp',
    lblEmailChannel: 'Contact Email',
    lblDomainChannel: 'Official Portal',
    sidebarHoursTitle: 'What our preparation covers',
    sidebarHoursList: [
      'Review of general and filing-specific document checklists.',
      'Structured organization of evidence and form preparation without clerical errors.',
      'Transparent triage whenever immigration attorney intervention is required.'
    ],
    sec8Kicker: 'Section 7 · Legal Framework & Notice',
    sec8Title: 'Regulatory transparency and scope of services',
    sec8Desc: 'We operate under strict clarity standards, respecting legal representation reserved for licensed attorneys and accredited representatives.',
    legalCaption: 'Migra360 legal framework and provisions',
    thAspect: 'Aspect',
    thProvision: 'Provision',
    legalBoxTitle: 'Official Legal Notice',
    legalNoticeText: 'Migra360 is a private information and document preparation service. We are not a law firm and are not affiliated with USCIS or any government agency. We do not provide legal advice. Official forms are free at uscis.gov. If your case is complex, consult an immigration attorney or an accredited representative.',
    footerSummary: 'Bilingual information and document preparation platform for U.S. and global immigration filings.',
    footerNavTitle: 'Catalog',
    footerContactTitle: 'Contact & Compliance',
    footerRights: '© 2026 Migra360.com. All rights reserved.',
    footerGovLinks: 'Free official forms at uscis.gov · travel.state.gov',
    waFloatLabel: 'Direct WhatsApp',
    chatToggleLabel: '360 Assistant',
    chatTitle: 'Migra360 Assistant',
    chatSubtitle: 'Official catalog database active · ES / EN',
    chatInputLabel: 'Type your immigration question',
    chatInputPlaceholder: 'E.g.: N-400, EB-2, F-1, Canada, fees...',
    chatSendBtn: 'Send',
    chatFooterWa: 'Chat with an advisor on WhatsApp (+1 754 304-9325) ↗',
    waDefaultGreeting: 'Hello Migra360.com, I am visiting the website and need guidance on an immigration procedure.',
    chatWelcome: 'Hi, I am the Migra360 Assistant connected directly to our official catalog database. Ask me about any form (N-400, I-90, I-130, I-485), U.S. visa (EB-2, O-1, H-1B, F-1, B-1/B-2, ESTA), destination (Canada, UK, Schengen, Spain, Australia), document checklists, or fees.',
    chatEvaluateAction: 'Pre-fill form',
    chatChecklistAction: 'View checklist',
    chatContinueWa: 'Continue on WhatsApp ↗'
  }
};

let currentLang = 'es';
let activeFilter = 'all';
let searchTerm = '';
let asteriskComplex = false;
let activeChecklistKey = 'eb2';
const checkedItemsState = new Set();

function getEffectiveModality(item) {
  if (!item) return 'direct';
  if (item.asterisk && asteriskComplex) return 'recommended';
  return item.modality;
}

function getModalityLabel(modKey, lang = currentLang) {
  const meta = MODALITY_META[modKey] || MODALITY_META.direct;
  return meta[lang];
}

function getModalityBadgeHTML(modKey, lang = currentLang) {
  const meta = MODALITY_META[modKey] || MODALITY_META.direct;
  return `<span class="badge ${meta.badgeClass}">${meta[lang]}</span>`;
}

function renderAllTranslations() {
  const t = UI_TEXT[currentLang];
  document.documentElement.lang = currentLang;
  document.title = t.docTitle;
  const metaDescEl = document.querySelector('meta[name="description"]');
  if (metaDescEl) metaDescEl.setAttribute('content', t.metaDesc);

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (typeof t[key] === 'string') {
      el.textContent = t[key];
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (typeof t[key] === 'string') {
      el.setAttribute('placeholder', t[key]);
    }
  });

  const sidebarList = document.getElementById('sidebar-prep-list');
  if (sidebarList && Array.isArray(t.sidebarHoursList)) {
    sidebarList.innerHTML = t.sidebarHoursList.map((item) => `<li>${item}</li>`).join('');
  }

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.setAttribute('aria-pressed', btn.dataset.lang === currentLang ? 'true' : 'false');
  });

  const asteriskNote = document.getElementById('asterisk-status-note');
  const asteriskBanner = document.getElementById('asterisk-banner');
  if (asteriskNote) {
    asteriskNote.textContent = asteriskComplex ? t.asteriskNoteOn : t.asteriskNoteOff;
  }
  if (asteriskBanner) {
    asteriskBanner.classList.toggle('is-complex', asteriskComplex);
  }
}

function renderUSProcedures() {
  const tbody = document.getElementById('us-procedures-tbody');
  const emptyState = document.getElementById('us-table-empty');
  if (!tbody) return;

  const t = UI_TEXT[currentLang];
  const query = searchTerm.trim().toLowerCase();
  let visibleCount = 0;

  tbody.innerHTML = US_PROCEDURES.map((proc) => {
    const effectiveMod = getEffectiveModality(proc);
    const modFilterMatch =
      activeFilter === 'all' ||
      (activeFilter === 'direct' && (effectiveMod === 'direct' || effectiveMod === 'directConditional')) ||
      activeFilter === effectiveMod;

    const searchHaystack = `${proc.name.es} ${proc.name.en} ${proc.form} ${proc.agency.es} ${proc.agency.en}`.toLowerCase();
    const searchMatch = !query || searchHaystack.includes(query);
    const isVisible = modFilterMatch && searchMatch;
    if (isVisible) visibleCount += 1;

    return `
      <tr class="${isVisible ? '' : 'is-hidden'}">
        <th scope="row">${proc.name[currentLang]}</th>
        <td><span class="code-chip">${proc.form}</span></td>
        <td>${proc.agency[currentLang]}</td>
        <td>${getModalityBadgeHTML(effectiveMod)}</td>
        <td>
          <button type="button" class="btn btn-outline btn-sm js-select-service" data-service-id="us:${proc.id}">
            ${t.btnEvaluate}
          </button>
        </td>
      </tr>
    `;
  }).join('');

  if (emptyState) {
    emptyState.classList.toggle('is-visible', visibleCount === 0);
  }
}

function renderUSVisas() {
  const grid = document.getElementById('visa-cards-grid');
  if (!grid) return;
  const t = UI_TEXT[currentLang];

  grid.innerHTML = US_VISAS.map((visa) => {
    return `
      <article class="visa-card">
        <div>
          <div class="visa-card-top">
            <div>
              <div class="visa-code">${visa.code}</div>
              <span class="visa-cat">${visa.category[currentLang]}</span>
            </div>
            ${getModalityBadgeHTML(visa.modality)}
          </div>
          <p class="visa-desc">${visa.description[currentLang]}</p>
        </div>
        <div class="visa-actions">
          <button type="button" class="btn btn-outline btn-sm js-open-checklist" data-checklist="${visa.checklistKey}">
            ${t.btnViewChecklist}
          </button>
          <button type="button" class="btn btn-primary btn-sm js-select-service" data-service-id="visa:${visa.id}">
            ${t.btnEvaluate}
          </button>
        </div>
      </article>
    `;
  }).join('');
}

function renderOtherCountries() {
  const tbody = document.getElementById('other-countries-tbody');
  if (!tbody) return;
  const t = UI_TEXT[currentLang];

  tbody.innerHTML = OTHER_COUNTRIES.map((item) => {
    return `
      <tr>
        <th scope="row">${item.country[currentLang]}</th>
        <td>${item.procedures[currentLang]}</td>
        <td>${getModalityBadgeHTML(item.modality)}</td>
        <td>
          <button type="button" class="btn btn-outline btn-sm js-select-service" data-service-id="country:${item.id}">
            ${t.btnEvaluate}
          </button>
        </td>
      </tr>
    `;
  }).join('');
}

function renderGeneralDocuments() {
  const list = document.getElementById('general-docs-list');
  if (!list) return;
  list.innerHTML = CHECKLISTS.general[currentLang].map((doc) => `<li>${doc}</li>`).join('');
}

function renderChecklistTabsAndItems() {
  const tabsBar = document.getElementById('checklist-tabs');
  const titleEl = document.getElementById('active-checklist-title');
  const badgeWrap = document.getElementById('active-checklist-badge');
  const itemsList = document.getElementById('active-checklist-items');
  if (!tabsBar || !itemsList) return;

  const tabKeys = ['eb2', 'o1', 'f1', 'b1b2', 'h1b'];
  if (!tabKeys.includes(activeChecklistKey)) {
    activeChecklistKey = 'eb2';
  }

  tabsBar.innerHTML = tabKeys.map((key) => {
    const cfg = CHECKLISTS[key];
    const selected = key === activeChecklistKey;
    return `
      <button
        type="button"
        role="tab"
        class="tab-btn"
        aria-selected="${selected ? 'true' : 'false'}"
        data-tab-key="${key}"
      >
        ${cfg.tabLabel[currentLang]}
      </button>
    `;
  }).join('');

  const activeData = CHECKLISTS[activeChecklistKey];
  if (titleEl) titleEl.textContent = activeData.title[currentLang];
  if (badgeWrap) badgeWrap.innerHTML = getModalityBadgeHTML(activeData.modality);

  itemsList.innerHTML = activeData.items[currentLang].map((item, idx) => {
    const checkId = `chk-${activeChecklistKey}-${idx}`;
    const isChecked = checkedItemsState.has(checkId);
    const isHighlight = activeData.highlightIndex === idx;
    return `
      <li class="checklist-item-row ${isHighlight ? 'is-highlight' : ''}">
        <input type="checkbox" id="${checkId}" data-check-key="${checkId}" ${isChecked ? 'checked' : ''}>
        <label for="${checkId}">${idx + 1}. ${item}</label>
      </li>
    `;
  }).join('');
}

function renderFeesTable() {
  const tbody = document.getElementById('fees-tbody');
  if (!tbody) return;

  tbody.innerHTML = FEES.map((fee) => `
    <tr>
      <th scope="row">${fee.concept[currentLang]}</th>
      <td><span class="code-chip">${fee.amount}</span></td>
      <td>${fee.appliesTo[currentLang]}</td>
    </tr>
  `).join('');
}

function renderLegalTable() {
  const tbody = document.getElementById('legal-tbody');
  if (!tbody) return;

  tbody.innerHTML = LEGAL_PROVISIONS.map((row) => `
    <tr>
      <th scope="row">${row.aspect[currentLang]}</th>
      <td>${row.provision[currentLang]}</td>
    </tr>
  `).join('');
}

function populateServiceSelect() {
  const select = document.getElementById('service-select');
  if (!select) return;
  const previousValue = select.value;
  const t = UI_TEXT[currentLang];

  const usOptions = US_PROCEDURES.map(
    (p) => `<option value="us:${p.id}">${p.form} — ${p.name[currentLang]}</option>`
  ).join('');

  const visaOptions = US_VISAS.map(
    (v) => `<option value="visa:${v.id}">${v.code} (${v.category[currentLang]})</option>`
  ).join('');

  const countryOptions = OTHER_COUNTRIES.map(
    (c) => `<option value="country:${c.id}">${c.country[currentLang]} — ${c.procedures[currentLang]}</option>`
  ).join('');

  select.innerHTML = `
    <option value="">${t.selectDefault}</option>
    <optgroup label="${t.optGroupUS}">${usOptions}</optgroup>
    <optgroup label="${t.optGroupVisas}">${visaOptions}</optgroup>
    <optgroup label="${t.optGroupCountries}">${countryOptions}</optgroup>
  `;

  if (previousValue) {
    select.value = previousValue;
  }
}

function resolveServiceByValue(val) {
  if (!val || !val.includes(':')) return null;
  const [group, id] = val.split(':');
  if (group === 'us') {
    const proc = US_PROCEDURES.find((p) => p.id === id);
    if (!proc) return null;
    return {
      label: `${proc.form} — ${proc.name[currentLang]}`,
      modality: getEffectiveModality(proc),
      asterisk: proc.asterisk
    };
  }
  if (group === 'visa') {
    const visa = US_VISAS.find((v) => v.id === id);
    if (!visa) return null;
    return {
      label: `Visa ${visa.code} (${visa.category[currentLang]})`,
      modality: visa.modality,
      asterisk: false
    };
  }
  if (group === 'country') {
    const country = OTHER_COUNTRIES.find((c) => c.id === id);
    if (!country) return null;
    return {
      label: `${country.country[currentLang]} (${country.procedures[currentLang]})`,
      modality: country.modality,
      asterisk: false
    };
  }
  return null;
}

function updateLiveModalityPreview() {
  const select = document.getElementById('service-select');
  const badgeEl = document.getElementById('live-modality-badge');
  const descEl = document.getElementById('live-modality-desc');
  if (!select || !badgeEl || !descEl) return;

  const t = UI_TEXT[currentLang];
  const resolved = resolveServiceByValue(select.value);

  if (!resolved) {
    badgeEl.innerHTML = `<span class="badge badge-neutral">Migra360</span>`;
    descEl.textContent = t.liveModalityDefault;
    return;
  }

  const modKey = resolved.modality;
  badgeEl.innerHTML = getModalityBadgeHTML(modKey);

  if (modKey === 'direct' || modKey === 'directConditional') {
    descEl.textContent = t.modDirectDesc;
  } else if (modKey === 'recommended') {
    descEl.textContent = t.modRecommendedDesc;
  } else {
    descEl.textContent = t.modAttorneyDesc;
  }
}

function openChecklistDialog(checklistKey) {
  const dialog = document.getElementById('checklist-dialog');
  const data = CHECKLISTS[checklistKey];
  if (!dialog || !data) return;

  const t = UI_TEXT[currentLang];
  document.getElementById('checklist-dialog-title').textContent = `${data.title[currentLang]} · ${t.modalTitleSuffix}`;
  document.getElementById('checklist-dialog-badge').innerHTML = getModalityBadgeHTML(data.modality);

  const generalOl = document.getElementById('dialog-general-list');
  const specificOl = document.getElementById('dialog-specific-list');
  if (generalOl) {
    generalOl.innerHTML = CHECKLISTS.general[currentLang].map((item) => `<li>${item}</li>`).join('');
  }
  if (specificOl) {
    specificOl.innerHTML = data.items[currentLang].map((item) => `<li>${item}</li>`).join('');
  }

  const evaluateBtn = document.getElementById('dialog-evaluate-btn');
  if (evaluateBtn) {
    const visaMap = {
      eb2: 'visa:eb-2',
      o1: 'visa:o-1',
      f1: 'visa:f-1',
      b1b2: 'visa:b1-b2',
      h1b: 'visa:h-1b',
      esta: 'visa:esta'
    };
    evaluateBtn.dataset.serviceTarget = visaMap[checklistKey] || '';
  }

  dialog.showModal();
}

function setupDialogLightDismiss() {
  const dialog = document.getElementById('checklist-dialog');
  if (!dialog) return;

  // Fallback for browsers without native closedby="any" support (e.g., Safari)
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    dialog.addEventListener('click', (event) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const isDialogContent = (
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width
      );
      if (isDialogContent) return;
      dialog.close();
    });
  }
}

function setupValidationAndAria() {
  const form = document.getElementById('evaluation-form');
  if (!form) return;

  // Fallback for older browsers without :user-invalid
  if (!CSS.supports('selector(:user-invalid)')) {
    const dirtyState = new WeakMap();
    const linkErrorFallback = (input, shown) => {
      const errorId = input.dataset.error;
      if (!errorId) return;
      const ids = (input.getAttribute('aria-describedby') || '')
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length) input.setAttribute('aria-describedby', ids.join(' '));
      else input.removeAttribute('aria-describedby');
    };

    const updateState = (input) => {
      const isValid = input.validity.valid;
      input.classList.toggle('user-invalid-fallback', !isValid);
      input.classList.toggle('user-valid-fallback', isValid);
      input.setAttribute('aria-invalid', isValid ? 'false' : 'true');
      linkErrorFallback(input, !isValid);
    };

    const handleFallbackEvent = (event) => {
      const input = event.target;
      if (event.type === 'reset') {
        const controls = input.elements || [];
        for (const control of controls) {
          dirtyState.delete(control);
          control.classList.remove('user-invalid-fallback', 'user-valid-fallback');
          if (control.matches('input, select, textarea')) control.setAttribute('aria-invalid', 'false');
          if (control.dataset?.error) linkErrorFallback(control, false);
        }
        return;
      }
      if (!input.checkValidity) return;
      if (event.type === 'invalid') {
        dirtyState.set(input, { hasInteracted: true, hasBlurred: true });
        updateState(input);
        return;
      }
      if (event.type === 'input' || event.type === 'change') {
        const state = dirtyState.get(input) || { hasInteracted: false, hasBlurred: false };
        state.hasInteracted = true;
        dirtyState.set(input, state);
        if (state.hasBlurred || input.type === 'checkbox' || input.tagName === 'SELECT') {
          updateState(input);
        }
      } else if (event.type === 'blur') {
        const state = dirtyState.get(input) || { hasInteracted: false, hasBlurred: false };
        state.hasBlurred = true;
        dirtyState.set(input, state);
        if (state.hasInteracted) updateState(input);
      }
    };

    form.querySelectorAll('input, select, textarea').forEach((el) => {
      if (!el.hasAttribute('aria-invalid')) el.setAttribute('aria-invalid', 'false');
    });
    form.addEventListener('blur', handleFallbackEvent, true);
    form.addEventListener('input', handleFallbackEvent);
    form.addEventListener('change', handleFallbackEvent);
    form.addEventListener('invalid', handleFallbackEvent, true);
    form.addEventListener('reset', handleFallbackEvent, true);
  }

  // Consistent ARIA Experience + polite live region
  const linkError = (el, shown) => {
    const errorId = el.dataset.error;
    if (!errorId) return;
    const ids = (el.getAttribute('aria-describedby') || '')
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
    else el.removeAttribute('aria-describedby');
  };

  const announcer = document.createElement('div');
  announcer.setAttribute('aria-live', 'polite');
  announcer.classList.add('visually-hidden');
  document.body.append(announcer);

  let announceTimer;
  let announcedField;

  const spokenText = (node) => {
    const copy = node.cloneNode(true);
    copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
    copy.querySelectorAll('[role="img"][aria-label]').forEach((n) =>
      n.replaceWith(`${n.getAttribute('aria-label')}: `)
    );
    return copy.textContent.replace(/\s+/g, ' ').trim();
  };

  const announceError = (el) => {
    const error = document.getElementById(el.dataset.error);
    if (!error) return;
    const label = el.labels?.[0] ? `${spokenText(el.labels[0])}: ` : '';
    clearTimeout(announceTimer);
    announcer.textContent = '';
    announcedField = el;
    announceTimer = setTimeout(() => {
      announcer.textContent = label + spokenText(error);
    }, 500);
  };

  const flagged = new WeakSet();
  const announced = new WeakSet();

  const syncAria = (el, announce = false) => {
    if (!el.matches?.('input, select, textarea')) return;
    const invalid = CSS.supports('selector(:user-invalid)')
      ? el.matches(':user-invalid')
      : el.classList.contains('user-invalid-fallback');

    if (invalid) {
      if (announce && !announced.has(el)) {
        announceError(el);
        announced.add(el);
      }
      el.setAttribute('aria-invalid', 'true');
      linkError(el, true);
      flagged.add(el);
    } else if (flagged.has(el) || el.getAttribute('aria-invalid') !== 'true') {
      el.setAttribute('aria-invalid', 'false');
      linkError(el, false);
      flagged.delete(el);
      announced.delete(el);
      if (announcedField === el) {
        clearTimeout(announceTimer);
        announcer.textContent = '';
      }
    }
  };

  form.querySelectorAll('input, select, textarea').forEach((el) => syncAria(el));

  form.addEventListener('blur', (e) => syncAria(e.target, true), true);
  form.addEventListener('input', (e) => {
    if (e.target.hasAttribute('aria-invalid')) syncAria(e.target);
  });
  form.addEventListener('change', (e) => syncAria(e.target, true), true);
  form.addEventListener('invalid', (e) => {
    announced.add(e.target);
    syncAria(e.target);
  }, true);
  form.addEventListener('reset', () => {
    setTimeout(() => [...form.elements].forEach((el) => syncAria(el)));
  }, true);
}

function buildWhatsAppMessage(payload) {
  const isEs = currentLang === 'es';
  const lines = isEs
    ? [
        'Hola equipo de Migra360.com, solicito evaluación documental:',
        `• Idioma preferido: Español`,
        `• Nombre: ${payload.name}`,
        `• Correo: ${payload.email}`,
        `• Teléfono: ${payload.phone}`,
        `• Trámite / Visa: ${payload.serviceLabel}`,
        `• Modalidad detectada: ${payload.modalityLabel}`,
        `• Condiciones especiales (*): ${payload.hasComplexHistory ? 'Sí' : 'No'}`,
        payload.notes ? `• Notas: ${payload.notes}` : null
      ]
    : [
        'Hello Migra360.com team, I would like a document evaluation:',
        `• Preferred language: English`,
        `• Full name: ${payload.name}`,
        `• Email: ${payload.email}`,
        `• Phone: ${payload.phone}`,
        `• Procedure / Visa: ${payload.serviceLabel}`,
        `• Detected modality: ${payload.modalityLabel}`,
        `• Special history (*): ${payload.hasComplexHistory ? 'Yes' : 'No'}`,
        payload.notes ? `• Notes: ${payload.notes}` : null
      ];

  return lines.filter(Boolean).join('\n');
}

function syncAsteriskState(newValue) {
  asteriskComplex = Boolean(newValue);
  const catalogToggle = document.getElementById('asterisk-toggle');
  const formToggle = document.getElementById('form-asterisk');
  if (catalogToggle) catalogToggle.checked = asteriskComplex;
  if (formToggle) formToggle.checked = asteriskComplex;

  renderAllTranslations();
  renderUSProcedures();
  updateLiveModalityPreview();
}

function setLanguage(lang, updateUrl = true) {
  currentLang = lang === 'en' ? 'en' : 'es';

  if (updateUrl) {
    const url = new URL(window.location.href);
    url.searchParams.set('lang', currentLang);
    window.history.replaceState({}, '', url.toString());
  }

  renderAllTranslations();
  renderUSProcedures();
  renderUSVisas();
  renderOtherCountries();
  renderGeneralDocuments();
  renderChecklistTabsAndItems();
  renderFeesTable();
  renderLegalTable();
  populateServiceSelect();
  updateLiveModalityPreview();
  updateDirectWhatsAppLinks();
  renderChatbotQuickChips();
}

function selectServiceAndScroll(serviceVal) {
  const chatWindow = document.getElementById('chatbot-window');
  const chatToggle = document.getElementById('chatbot-toggle-btn');
  if (chatWindow && !chatWindow.hidden) {
    chatWindow.hidden = true;
    chatToggle?.setAttribute('aria-expanded', 'false');
  }
  const select = document.getElementById('service-select');
  if (select && serviceVal) {
    select.value = serviceVal;
    updateLiveModalityPreview();
  }
  const section = document.getElementById('evaluacion');
  if (section) {
    section.scrollIntoView({ behavior: 'smooth' });
  }
  setTimeout(() => {
    document.getElementById('full-name')?.focus();
  }, 450);
}

/* ============================================================================
   Chatbot Engine (Live Catalog Database + Direct WhatsApp +1 754 304-9325)
   ============================================================================ */

let chatbotHasUserHistory = false;

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function normalizeQuery(text) {
  return String(text || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

function buildWhatsAppDirectUrl(customMessage) {
  const msg = customMessage || UI_TEXT[currentLang].waDefaultGreeting;
  return `https://wa.me/${CONFIG.whatsappDigits}?text=${encodeURIComponent(msg)}`;
}

function updateDirectWhatsAppLinks() {
  const url = buildWhatsAppDirectUrl();
  ['floating-wa-btn', 'chatbot-header-wa', 'chatbot-footer-wa'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.setAttribute('href', url);
  });

  if (!chatbotHasUserHistory) {
    const box = document.getElementById('chatbot-messages');
    if (box) {
      box.innerHTML = '';
      appendBotMessage(`<p>${escapeHtml(UI_TEXT[currentLang].chatWelcome)}</p>`);
    }
  }
}

function renderChatbotQuickChips() {
  const container = document.getElementById('chatbot-quick-chips');
  if (!container) return;

  const chips = currentLang === 'es'
    ? [
        { label: 'Trámites USCIS (14)', query: 'tramites uscis' },
        { label: 'Visas EE. UU.', query: 'visas eeuu' },
        { label: 'Canadá, UK y Schengen', query: 'otros paises' },
        { label: 'Requisitos F-1 / EB-2', query: 'requisitos documentos' },
        { label: 'Tarifas Nov 2026', query: 'tarifas' },
        { label: 'Regla del asterisco (*)', query: 'asterisco' }
      ]
    : [
        { label: 'U.S. Procedures (14)', query: 'us procedures' },
        { label: 'U.S. Visas', query: 'us visas' },
        { label: 'Canada, UK & Schengen', query: 'other countries' },
        { label: 'F-1 / EB-2 Checklists', query: 'document requirements' },
        { label: 'Nov 2026 Fees', query: 'fees' },
        { label: 'Asterisk Rule (*)', query: 'asterisk' }
      ];

  container.innerHTML = chips
    .map((c) => `<button type="button" class="chat-chip" data-chat-query="${escapeHtml(c.query)}">${escapeHtml(c.label)}</button>`)
    .join('');
}

function appendUserMessage(text) {
  const box = document.getElementById('chatbot-messages');
  if (!box) return;
  const msgEl = document.createElement('div');
  msgEl.className = 'chat-msg chat-msg-user';
  msgEl.textContent = text;
  box.appendChild(msgEl);
  box.scrollTop = box.scrollHeight;
}

function appendBotMessage(htmlContent) {
  const box = document.getElementById('chatbot-messages');
  if (!box) return;
  const msgEl = document.createElement('div');
  msgEl.className = 'chat-msg chat-msg-bot';
  msgEl.innerHTML = htmlContent;
  box.appendChild(msgEl);
  box.scrollTop = box.scrollHeight;
}

function renderChatActionButtons({ serviceId, checklistKey, waText }) {
  const t = UI_TEXT[currentLang];
  const parts = [];
  if (checklistKey) {
    parts.push(
      `<button type="button" class="chat-action-btn js-open-checklist" data-checklist="${escapeHtml(checklistKey)}">${escapeHtml(t.chatChecklistAction)}</button>`
    );
  }
  if (serviceId) {
    parts.push(
      `<button type="button" class="chat-action-btn js-select-service" data-service-id="${escapeHtml(serviceId)}">${escapeHtml(t.chatEvaluateAction)}</button>`
    );
  }
  parts.push(
    `<a href="${buildWhatsAppDirectUrl(waText)}" target="_blank" rel="noopener noreferrer" class="chat-action-btn chat-action-wa">${escapeHtml(t.chatContinueWa)}</a>`
  );
  return `<div class="chat-result-actions">${parts.join('')}</div>`;
}

function answerChatbotQuery(rawQuery) {
  const q = normalizeQuery(rawQuery);
  const isEs = currentLang === 'es';
  if (!q) return '';

  // 1. Check exact or keyword matches in US_PROCEDURES
  const procKeywords = {
    'i-90': ['i-90', 'i90', 'green card', 'residencia permanente', 'renovacion', 'reemplazo'],
    'n-400': ['n-400', 'n400', 'ciudadania', 'naturalizacion', 'citizenship', 'naturalization'],
    'i-751': ['i-751', 'i751', 'remocion', 'matrimonio', 'marriage', 'conditions'],
    'i-765': ['i-765', 'i765', 'permiso de trabajo', 'employment authorization', 'ead'],
    'i-539': ['i-539', 'i539', 'extension', 'cambio de estatus', 'nonimmigrant status'],
    'i-131': ['i-131', 'i131', 'documento de viaje', 'reingreso', 'reentry', 'travel document'],
    'i-130': ['i-130', 'i130', 'peticion familiar', 'familiar extranjero', 'alien relative'],
    'i-485': ['i-485', 'i485', 'ajuste de estatus', 'adjustment of status'],
    'n-600': ['n-600', 'n600', 'hijos', 'certificado de ciudadania', 'children'],
    'i-912': ['i-912', 'i912', 'exencion de tarifas', 'fee waiver'],
    'ar-11': ['ar-11', 'ar11', 'cambio de direccion', 'change of address'],
    'g-639': ['g-639', 'g639', 'foia', 'expediente'],
    'ds-11-82': ['ds-11', 'ds11', 'ds-82', 'ds82', 'pasaporte estadounidense', 'u.s. passport', 'us passport'],
    'asilo-eoir': ['asilo', 'asylum', 'corte', 'court', 'eoir', 'perdon', 'perdones', 'waiver']
  };

  const matchedProcs = US_PROCEDURES.filter((proc) => {
    const baseText = normalizeQuery(`${proc.name.es} ${proc.name.en} ${proc.form} ${proc.agency.es}`);
    const aliases = procKeywords[proc.id] || [];
    return baseText.includes(q) || aliases.some((kw) => q.includes(kw));
  });

  // 2. Check US_VISAS
  const visaKeywords = {
    'eb-2': ['eb-2', 'eb2', 'niw', 'i-140', 'i140', 'perm', 'dhanasar', 'interes nacional', 'maestria', 'profesionales', 'titulo avanzado'],
    'o-1': ['o-1', 'o1', 'i-129', 'i129', 'habilidad extraordinaria', 'extraordinary', 'trabajo', 'work'],
    'h-1b': ['h-1b', 'h1b', 'lca', 'sorteo', 'lottery', 'especializadas', 'trabajo', 'work', 'empleador'],
    'f-1': ['f-1', 'f1', 'i-20', 'i20', 'sevis', 'estudiante', 'estudio', 'estudios', 'student', 'study', 'idiomas', 'redes sociales'],
    'b1-b2': ['b-1', 'b-2', 'b1/b2', 'b1', 'b2', 'ds-160', 'ds160', 'turismo', 'turista', 'negocios', 'tourist', 'business'],
    'esta': ['esta', 'exencion de visa', 'visa waiver']
  };

  const matchedVisas = US_VISAS.filter((visa) => {
    const baseText = normalizeQuery(`${visa.code} ${visa.category.es} ${visa.category.en} ${visa.description.es} ${visa.description.en}`);
    const aliases = visaKeywords[visa.id] || [];
    return baseText.includes(q) || aliases.some((kw) => q.includes(kw));
  });

  // 3. Check OTHER_COUNTRIES
  const countryKeywords = {
    canada: ['canada', 'eta'],
    uk: ['reino unido', 'uk', 'united kingdom', 'inglaterra', 'londres'],
    schengen: ['schengen', 'etias', 'europa', 'europe'],
    spain: ['espana', 'spain', 'madrid', 'barcelona'],
    australia: ['australia'],
    origin: ['pais de origen', 'consular', 'consulares', 'country of origin', 'pasaportes']
  };

  const matchedCountries = OTHER_COUNTRIES.filter((c) => {
    const baseText = normalizeQuery(`${c.country.es} ${c.country.en} ${c.procedures.es} ${c.procedures.en}`);
    const aliases = countryKeywords[c.id] || [];
    return baseText.includes(q) || aliases.some((kw) => q.includes(kw));
  });

  // 4. Broad categories & specific topics
  const asksFees = ['tarifa', 'precio', 'costo', 'cuanto', 'fee', 'fees', 'cost', 'mrv', 'sevis', 'i-901', 'integrity', '185', '350', '250'].some((k) => q.includes(k));
  const asksAsterisk = ['asterisco', 'asterisk', 'antecedente', 'criminal', 'deportacion', 'permanencia irregular', 'ausencia', 'unlawful'].some((k) => q.includes(k));
  const asksChecklists = ['requisito', 'documento', 'checklist', 'requirement', 'document', 'traduccion'].some((k) => q.includes(k));
  const asksUSList = ['tramites uscis', 'tramites ee', 'us procedures', '14 tramites', 'catalogo us'].some((k) => q.includes(k));
  const asksVisasList = ['visas eeuu', 'visas ee', 'us visas', 'todas las visas'].some((k) => q.includes(k));
  const asksCountriesList = ['otros paises', 'other countries', 'paises'].some((k) => q.includes(k));
  const asksLegal = ['legal', 'abogado', 'attorney', 'uscis', 'afiliacion', 'privacidad', 'datos', 'modalidad'].some((k) => q.includes(k));

  // Direct hits on specific procedures, visas, or countries
  if (matchedProcs.length > 0 || matchedVisas.length > 0 || matchedCountries.length > 0) {
    const cards = [];

    matchedProcs.slice(0, 4).forEach((proc) => {
      const mod = getEffectiveModality(proc);
      const waMsg = isEs
        ? `Hola Migra360.com, consulto sobre el trámite ${proc.form} (${proc.name.es}).`
        : `Hello Migra360.com, I am inquiring about Form ${proc.form} (${proc.name.en}).`;

      cards.push(`
        <li class="chat-result-card">
          <div class="chat-result-title">${escapeHtml(proc.name[currentLang])}</div>
          <div class="chat-result-meta">
            <span class="code-chip">${escapeHtml(proc.form)}</span>
            <span class="badge badge-neutral">${escapeHtml(proc.agency[currentLang])}</span>
            ${getModalityBadgeHTML(mod)}
          </div>
          ${proc.asterisk ? `<small style="color:var(--ink-700);">${escapeHtml(UI_TEXT[currentLang].usFootnote)}</small>` : ''}
          ${renderChatActionButtons({ serviceId: `us:${proc.id}`, waText: waMsg })}
        </li>
      `);
    });

    matchedVisas.slice(0, 3).forEach((visa) => {
      const chk = CHECKLISTS[visa.checklistKey];
      const topDocs = chk ? chk.items[currentLang].slice(0, 3) : [];
      const waMsg = isEs
        ? `Hola Migra360.com, quisiera asesoría documental para la Visa ${visa.code} (${visa.category.es}).`
        : `Hello Migra360.com, I would like document guidance for Visa ${visa.code} (${visa.category.en}).`;

      cards.push(`
        <li class="chat-result-card">
          <div class="chat-result-title">Visa ${escapeHtml(visa.code)} · ${escapeHtml(visa.category[currentLang])}</div>
          <div class="chat-result-meta">${getModalityBadgeHTML(visa.modality)}</div>
          <p style="margin:0.2rem 0; font-size:0.8rem; color:var(--ink-700);">${escapeHtml(visa.description[currentLang])}</p>
          ${
            topDocs.length
              ? `<small style="color:var(--ink-700);"><strong>${isEs ? 'Documentos clave' : 'Key requirements'}:</strong> ${topDocs.map((d) => escapeHtml(d)).join(' · ')}</small>`
              : ''
          }
          ${renderChatActionButtons({ serviceId: `visa:${visa.id}`, checklistKey: visa.checklistKey, waText: waMsg })}
        </li>
      `);
    });

    matchedCountries.slice(0, 4).forEach((c) => {
      const waMsg = isEs
        ? `Hola Migra360.com, consulto sobre trámites para ${c.country.es} (${c.procedures.es}).`
        : `Hello Migra360.com, I am inquiring about procedures for ${c.country.en} (${c.procedures.en}).`;

      cards.push(`
        <li class="chat-result-card">
          <div class="chat-result-title">${escapeHtml(c.country[currentLang])}</div>
          <div class="chat-result-meta">${getModalityBadgeHTML(c.modality)}</div>
          <p style="margin:0.2rem 0; font-size:0.8rem; color:var(--ink-700);">${escapeHtml(c.procedures[currentLang])}</p>
          ${renderChatActionButtons({ serviceId: `country:${c.id}`, waText: waMsg })}
        </li>
      `);
    });

    const intro = isEs
      ? `Encontré esta información en el catálogo oficial de Migra360:`
      : `I found the following records in the official Migra360 catalog:`;

    return `<p>${escapeHtml(intro)}</p><ul class="chat-result-list">${cards.join('')}</ul>`;
  }

  if (asksFees) {
    const rows = FEES.map(
      (f) => `<li><strong>${escapeHtml(f.concept[currentLang])}:</strong> ${escapeHtml(f.amount)} (${escapeHtml(f.appliesTo[currentLang])})</li>`
    ).join('');
    const waMsg = isEs
      ? 'Hola Migra360.com, tengo preguntas sobre las tarifas oficiales de referencia y su servicio.'
      : 'Hello Migra360.com, I have questions about the official reference fees and your service.';
    return `
      <p><strong>${escapeHtml(UI_TEXT[currentLang].sec6Title)}</strong></p>
      <ul style="margin:0.35rem 0 0.5rem; padding-left:1.1rem; font-size:0.82rem;">${rows}</ul>
      <p><small>${escapeHtml(UI_TEXT[currentLang].feesCalloutBody)}</small></p>
      ${renderChatActionButtons({ waText: waMsg })}
    `;
  }

  if (asksAsterisk) {
    const waMsg = isEs
      ? 'Hola Migra360.com, quisiera verificar si mi caso (N-400 / I-751 / I-130) requiere asesoría legal recomendada.'
      : 'Hello Migra360.com, I want to verify whether my case (N-400 / I-751 / I-130) requires recommended legal counsel.';
    return `
      <p><strong>${isEs ? 'Regla del Asterisco (*)' : 'Asterisk Rule (*)'}:</strong></p>
      <p>${escapeHtml(UI_TEXT[currentLang].usFootnote)}</p>
      <p>${isEs ? 'Aplica específicamente a:' : 'Applies specifically to:'} <span class="code-chip">N-400</span> <span class="code-chip">I-751</span> <span class="code-chip">I-130</span></p>
      ${renderChatActionButtons({ waText: waMsg })}
    `;
  }

  if (asksChecklists) {
    const genItems = CHECKLISTS.general[currentLang].map((d) => `<li>${escapeHtml(d)}</li>`).join('');
    const waMsg = isEs
      ? 'Hola Migra360.com, necesito revisar la lista de requisitos documentales para mi visa.'
      : 'Hello Migra360.com, I need to review the document checklist for my visa.';
    return `
      <p><strong>${escapeHtml(UI_TEXT[currentLang].genDocsTitle)}</strong></p>
      <ol style="margin:0.35rem 0 0.55rem; padding-left:1.15rem; font-size:0.82rem;">${genItems}</ol>
      <p>${isEs ? 'Abre el checklist específico que necesites:' : 'Open the specific visa checklist you need:'}</p>
      <div class="chat-result-actions">
        <button type="button" class="chat-action-btn js-open-checklist" data-checklist="eb2">EB-2</button>
        <button type="button" class="chat-action-btn js-open-checklist" data-checklist="o1">O-1</button>
        <button type="button" class="chat-action-btn js-open-checklist" data-checklist="f1">F-1</button>
        <button type="button" class="chat-action-btn js-open-checklist" data-checklist="b1b2">B-1/B-2</button>
        <button type="button" class="chat-action-btn js-open-checklist" data-checklist="h1b">H-1B</button>
        <a href="${buildWhatsAppDirectUrl(waMsg)}" target="_blank" rel="noopener noreferrer" class="chat-action-btn chat-action-wa">${escapeHtml(UI_TEXT[currentLang].chatContinueWa)}</a>
      </div>
    `;
  }

  if (asksUSList) {
    const listItems = US_PROCEDURES.map(
      (p) => `<li><strong>${escapeHtml(p.form)}:</strong> ${escapeHtml(p.name[currentLang])}</li>`
    ).join('');
    const waMsg = isEs
      ? 'Hola Migra360.com, quiero consultar sobre uno de los 14 trámites en EE. UU.'
      : 'Hello Migra360.com, I want to inquire about one of the 14 U.S. procedures.';
    return `
      <p><strong>${escapeHtml(UI_TEXT[currentLang].sec2Title)} (14):</strong></p>
      <ul style="margin:0.35rem 0 0.5rem; padding-left:1.1rem; font-size:0.8rem; max-height:210px; overflow-y:auto;">${listItems}</ul>
      ${renderChatActionButtons({ waText: waMsg })}
    `;
  }

  if (asksVisasList) {
    const cards = US_VISAS.map((v) => `
      <li class="chat-result-card">
        <div class="chat-result-title">Visa ${escapeHtml(v.code)} (${escapeHtml(v.category[currentLang])})</div>
        <div class="chat-result-meta">${getModalityBadgeHTML(v.modality)}</div>
        ${renderChatActionButtons({
          serviceId: `visa:${v.id}`,
          checklistKey: v.checklistKey,
          waText: isEs ? `Hola Migra360.com, consulto por la Visa ${v.code}.` : `Hello Migra360.com, inquiring about Visa ${v.code}.`
        })}
      </li>
    `).join('');
    return `<p><strong>${escapeHtml(UI_TEXT[currentLang].sec3Title)} (6):</strong></p><ul class="chat-result-list">${cards}</ul>`;
  }

  if (asksCountriesList) {
    const listItems = OTHER_COUNTRIES.map(
      (c) => `<li><strong>${escapeHtml(c.country[currentLang])}:</strong> ${escapeHtml(c.procedures[currentLang])}</li>`
    ).join('');
    const waMsg = isEs
      ? 'Hola Migra360.com, consulto por trámites migratorios en otro país (Canadá / Reino Unido / Schengen / España / Australia).'
      : 'Hello Migra360.com, I am inquiring about procedures for another country (Canada / UK / Schengen / Spain / Australia).';
    return `
      <p><strong>${escapeHtml(UI_TEXT[currentLang].sec4Title)}:</strong></p>
      <ul style="margin:0.35rem 0 0.5rem; padding-left:1.1rem; font-size:0.82rem;">${listItems}</ul>
      ${renderChatActionButtons({ waText: waMsg })}
    `;
  }

  if (asksLegal) {
    const provisions = LEGAL_PROVISIONS.map(
      (row) => `<li><strong>${escapeHtml(row.aspect[currentLang])}:</strong> ${escapeHtml(row.provision[currentLang])}</li>`
    ).join('');
    return `
      <p><strong>${escapeHtml(UI_TEXT[currentLang].legalBoxTitle)}</strong></p>
      <ul style="margin:0.35rem 0 0.5rem; padding-left:1.1rem; font-size:0.8rem;">${provisions}</ul>
      <p><small>${escapeHtml(UI_TEXT[currentLang].legalNoticeText)}</small></p>
      ${renderChatActionButtons({ waText: UI_TEXT[currentLang].waDefaultGreeting })}
    `;
  }

  // Fallback: forward exact user question directly to WhatsApp +1 (754) 304-9325
  const fallbackWa = isEs
    ? `Hola Migra360.com, tengo esta consulta: "${rawQuery}"`
    : `Hello Migra360.com, I have a question: "${rawQuery}"`;

  const fallbackText = isEs
    ? `No encontré un código exacto para "${rawQuery}", pero puedes consultarnos por formulario (ej. N-400, I-130, EB-2, F-1, eTA, ETIAS), o enviar tu pregunta directo a nuestro WhatsApp:`
    : `I did not match an exact code for "${rawQuery}", so try asking by form (e.g. N-400, I-130, EB-2, F-1, eTA, ETIAS), or send your question directly to our WhatsApp:`;

  return `<p>${escapeHtml(fallbackText)}</p>${renderChatActionButtons({ waText: fallbackWa })}`;
}

function handleChatbotSubmit(queryText) {
  const trimmed = String(queryText || '').trim();
  if (!trimmed) return;
  chatbotHasUserHistory = true;
  appendUserMessage(trimmed);
  const replyHtml = answerChatbotQuery(trimmed);
  appendBotMessage(replyHtml);
}

function setupChatbot() {
  const toggleBtn = document.getElementById('chatbot-toggle-btn');
  const closeBtn = document.getElementById('chatbot-close-btn');
  const chatWindow = document.getElementById('chatbot-window');
  const chatForm = document.getElementById('chatbot-form');
  const chatInput = document.getElementById('chatbot-input');
  const chipsWrap = document.getElementById('chatbot-quick-chips');
  if (!toggleBtn || !chatWindow) return;

  const setOpen = (isOpen) => {
    chatWindow.hidden = !isOpen;
    toggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    if (isOpen) {
      setTimeout(() => chatInput?.focus(), 60);
    }
  };

  toggleBtn.addEventListener('click', () => {
    setOpen(chatWindow.hidden);
  });

  closeBtn?.addEventListener('click', () => {
    setOpen(false);
    toggleBtn.focus();
  });

  chatWindow.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      setOpen(false);
      toggleBtn.focus();
    }
  });

  chipsWrap?.addEventListener('click', (e) => {
    const chip = e.target.closest('.chat-chip');
    if (!chip) return;
    handleChatbotSubmit(chip.dataset.chatQuery || chip.textContent);
  });

  chatForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = chatInput?.value || '';
    if (!val.trim()) return;
    handleChatbotSubmit(val);
    chatInput.value = '';
    chatInput.focus();
  });
}

function init() {
  const params = new URLSearchParams(window.location.search);
  const initialLang = params.get('lang') === 'en' ? 'en' : 'es';

  setLanguage(initialLang, false);
  setupDialogLightDismiss();
  setupValidationAndAria();
  setupChatbot();

  // Language buttons
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
  });

  // Mobile menu toggle
  const menuBtn = document.getElementById('mobile-menu-toggle');
  const mainNav = document.getElementById('main-nav');
  if (menuBtn && mainNav) {
    menuBtn.addEventListener('click', () => {
      const expanded = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
      mainNav.classList.toggle('is-open', !expanded);
    });
    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        menuBtn.setAttribute('aria-expanded', 'false');
        mainNav.classList.remove('is-open');
      });
    });
  }

  // Search & modality filters
  const searchInput = document.getElementById('catalog-search');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchTerm = e.target.value;
      renderUSProcedures();
    });
  }

  document.querySelectorAll('.filter-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      activeFilter = pill.dataset.filter;
      document.querySelectorAll('.filter-pill').forEach((p) => {
        p.setAttribute('aria-pressed', p === pill ? 'true' : 'false');
      });
      renderUSProcedures();
    });
  });

  // Sync asterisk toggles
  document.getElementById('asterisk-toggle')?.addEventListener('change', (e) => {
    syncAsteriskState(e.target.checked);
  });
  document.getElementById('form-asterisk')?.addEventListener('change', (e) => {
    syncAsteriskState(e.target.checked);
  });

  // Delegated clicks for evaluating procedures, opening checklists, and switching checklist tabs
  document.addEventListener('click', (e) => {
    const evalBtn = e.target.closest('.js-select-service');
    if (evalBtn) {
      selectServiceAndScroll(evalBtn.dataset.serviceId);
      return;
    }

    const chkBtn = e.target.closest('.js-open-checklist');
    if (chkBtn) {
      openChecklistDialog(chkBtn.dataset.checklist);
      return;
    }

    const tabBtn = e.target.closest('.tab-btn');
    if (tabBtn) {
      activeChecklistKey = tabBtn.dataset.tabKey;
      renderChecklistTabsAndItems();
    }
  });

  // Checklist checkbox tracking
  document.getElementById('active-checklist-items')?.addEventListener('change', (e) => {
    const key = e.target.dataset.checkKey;
    if (!key) return;
    if (e.target.checked) checkedItemsState.add(key);
    else checkedItemsState.delete(key);
  });

  // Copy & WhatsApp buttons on checklist section
  document.getElementById('copy-checklist-btn')?.addEventListener('click', async () => {
    const activeData = CHECKLISTS[activeChecklistKey];
    if (!activeData) return;
    const t = UI_TEXT[currentLang];
    const generalLines = CHECKLISTS.general[currentLang].map((d, i) => `  ${i + 1}. ${d}`);
    const specificLines = activeData.items[currentLang].map((d, i) => `  ${i + 1}. ${d}`);
    const text = [
      `Migra360.com — ${activeData.title[currentLang]}`,
      `\n${t.genDocsTitle}:`,
      ...generalLines,
      `\n${activeData.title[currentLang]}:`,
      ...specificLines
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
      const btn = document.getElementById('copy-checklist-btn');
      const prev = btn.textContent;
      btn.textContent = t.copiedText;
      setTimeout(() => {
        btn.textContent = UI_TEXT[currentLang].copyChecklistBtn;
      }, 2200);
    } catch {
      // Clipboard blocked in restricted contexts; ignore silently
    }
  });

  document.getElementById('send-checklist-wa-btn')?.addEventListener('click', () => {
    const activeData = CHECKLISTS[activeChecklistKey];
    if (!activeData) return;
    const msg =
      currentLang === 'es'
        ? `Hola Migra360.com, quisiera orientación documental para el checklist de ${activeData.title.es}.`
        : `Hello Migra360.com, I would like document preparation guidance for the ${activeData.title.en} checklist.`;
    window.open(`https://wa.me/${CONFIG.whatsappDigits}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
  });

  // Dialog buttons
  document.getElementById('dialog-close-btn')?.addEventListener('click', () => {
    document.getElementById('checklist-dialog')?.close();
  });

  document.getElementById('dialog-evaluate-btn')?.addEventListener('click', (e) => {
    const target = e.currentTarget.dataset.serviceTarget;
    document.getElementById('checklist-dialog')?.close();
    selectServiceAndScroll(target);
  });

  // Service select live modality preview
  document.getElementById('service-select')?.addEventListener('change', updateLiveModalityPreview);

  // Evaluation form submit
  const form = document.getElementById('evaluation-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!form.checkValidity()) return;

      const name = document.getElementById('full-name').value.trim();
      const email = document.getElementById('email').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const serviceVal = document.getElementById('service-select').value;
      const notes = document.getElementById('case-notes').value.trim();
      const resolved = resolveServiceByValue(serviceVal) || {
        label: serviceVal,
        modality: 'direct'
      };

      const messageText = buildWhatsAppMessage({
        name,
        email,
        phone,
        serviceLabel: resolved.label,
        modalityLabel: getModalityLabel(resolved.modality),
        hasComplexHistory: asteriskComplex,
        notes
      });

      const waUrl = `https://wa.me/${CONFIG.whatsappDigits}?text=${encodeURIComponent(messageText)}`;
      const mailSubject = encodeURIComponent(`Migra360.com — ${resolved.label} (${name})`);
      const mailUrl = `mailto:${CONFIG.email}?subject=${mailSubject}&body=${encodeURIComponent(messageText)}`;

      const resultBox = document.getElementById('submission-result');
      const waFallback = document.getElementById('result-wa-link');
      const mailFallback = document.getElementById('result-mail-link');
      if (waFallback) waFallback.href = waUrl;
      if (mailFallback) mailFallback.href = mailUrl;
      if (resultBox) resultBox.classList.add('is-visible');

      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });

    form.addEventListener('reset', () => {
      document.getElementById('submission-result')?.classList.remove('is-visible');
      setTimeout(updateLiveModalityPreview, 20);
    });
  }
}

document.addEventListener('DOMContentLoaded', init);
