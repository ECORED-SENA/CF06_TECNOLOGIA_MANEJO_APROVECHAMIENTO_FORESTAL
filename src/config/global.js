export default {
  global: {
    Name: 'Diagnóstico integral y gestión de datos ambientales en unidades productivas',
    Description:
      'El diagnóstico integral de las unidades productivas permite caracterizar sus condiciones biofísicas, productivas y socioeconómicas e identificar indicadores de degradación del suelo. Mediante el registro y análisis de datos ambientales, se fundamentan planes de tratamiento y conservación, prácticas de gestión ambiental predial y acciones de seguimiento para evaluar la efectividad de las intervenciones.',
    imagenBannerPrincipal: '@/assets/curso/portada/banner-principal.png',
    fondoBannerPrincipal: '@/assets/curso/portada/fondo-banner-principal.png',
    imagenesDecorativasBanner: [
      {
        clases: ['banner-principal-decorativo-1', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-1.svg',
      },
      {
        clases: ['banner-principal-decorativo-2', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-2.svg',
      },
      {
        clases: ['banner-principal-decorativo-3', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-3.svg',
      },
    ],
  },
  menuPrincipal: {
    menu: [
      {
        nombreRuta: 'inicio',
        icono: 'fas fa-home',
        titulo: 'Volver al inicio',
      },
      {
        nombreRuta: 'introduccion',
        icono: 'fas fa-info-circle',
        titulo: 'Introducción',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'tema1',
        numero: '1',
        titulo: 'Interpretación de diagnóstico integral',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '1.1',
            titulo: 'Concepto de diagnóstico integral',
            hash: 't_1_1',
          },
          {
            numero: '1.2',
            titulo: 'Diagnóstico biofísico',
            hash: 't_1_2',
          },
          {
            numero: '1.3',
            titulo: 'Diagnóstico productivo',
            hash: 't_1_3',
          },
          {
            numero: '1.4',
            titulo: 'Factores socioeconómicos',
            hash: 't_1_4',
          },
          {
            numero: '1.5',
            titulo: 'Variables ambientales de la unidad productiva',
            hash: 't_1_5',
          },
          {
            numero: '1.6',
            titulo: 'Resiliencia del agroecosistema',
            hash: 't_1_6',
          },
        ],
      },
      {
        nombreRuta: 'tema2',
        numero: '2',
        titulo: 'Indicadores de degradación del suelo',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '2.1',
            titulo: 'Tipos de erosión',
            hash: 't_2_1',
          },
          {
            numero: '2.2',
            titulo: 'Pérdida de materia orgánica (MOS)',
            hash: 't_2_2',
          },
          {
            numero: '2.3',
            titulo: 'Salinización y sodificación',
            hash: 't_2_3',
          },
          {
            numero: '2.4',
            titulo: 'Compactación',
            hash: 't_2_4',
          },
          {
            numero: '2.5',
            titulo: 'Pérdida de biodiversidad microbiana',
            hash: 't_2_5',
          },
        ],
      },
      {
        nombreRuta: 'tema3',
        numero: '3',
        titulo: 'Metodologías de ponderación de daño edáfico',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '3.1',
            titulo: 'Calificación del índice de calidad del suelo (ICS/SQI)',
            hash: 't_3_1',
          },
          {
            numero: '3.2',
            titulo: 'Evaluación visual del suelo (VSA-FAO)',
            hash: 't_3_2',
          },
          {
            numero: '3.3',
            titulo: 'Ecuación Universal de Pérdida de Suelo (USLE/RUSLE)',
            hash: 't_3_3',
          },
        ],
      },
      {
        nombreRuta: 'tema4',
        numero: '4',
        titulo: 'Gestión de información técnica',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '4.1',
            titulo: 'Técnicas de registro de datos',
            hash: 't_4_1',
          },
          {
            numero: '4.2',
            titulo: 'Tabulación de variables ecológicas',
            hash: 't_4_2',
          },
          {
            numero: '4.3',
            titulo: 'Técnicas de análisis de información',
            hash: 't_4_3',
          },
          {
            numero: '4.4',
            titulo: 'Especificaciones de hallazgos',
            hash: 't_4_4',
          },
          {
            numero: '4.5',
            titulo: 'Procedimiento técnico de documentación',
            hash: 't_4_5',
          },
        ],
      },
      {
        nombreRuta: 'tema5',
        numero: '5',
        titulo: 'Concepto de plan de tratamiento de suelos',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '5.1',
            titulo: 'Metodologías de restauración edáfica',
            hash: 't_5_1',
          },
          {
            numero: '5.2',
            titulo: 'Biofertilización',
            hash: 't_5_2',
          },
          {
            numero: '5.3',
            titulo: 'Coberturas vegetales',
            hash: 't_5_3',
          },
          {
            numero: '5.4',
            titulo: 'Labranza de conservación',
            hash: 't_5_4',
          },
          {
            numero: '5.5',
            titulo: 'Principios agroecológicos aplicados al suelo',
            hash: 't_5_5',
          },
        ],
      },
      {
        nombreRuta: 'tema6',
        numero: '6',
        titulo: 'Gestión ambiental predial',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '6.1',
            titulo: 'Tipos de residuos agropecuarios',
            hash: 't_6_1',
          },
          {
            numero: '6.2',
            titulo: 'Compostaje',
            hash: 't_6_2',
          },
          {
            numero: '6.3',
            titulo: 'Lombricultura (vermicompostaje)',
            hash: 't_6_3',
          },
        ],
      },
      {
        nombreRuta: 'tema7',
        numero: '7',
        titulo:
          'Normativa ambiental de saneamiento rural y evaluación de tratamientos',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '7.1',
            titulo: 'Conceptos fundamentales',
            hash: 't_7_1',
          },
          {
            numero: '7.2',
            titulo: 'Evaluación de efectividad de tratamientos',
            hash: 't_7_2',
          },
        ],
      },
    ],
    subMenu: [
      {
        icono: 'fas fa-sitemap',
        titulo: 'Síntesis',
        nombreRuta: 'sintesis',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'actividad',
        icono: 'far fa-question-circle',
        titulo: 'Actividad didáctica',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'glosario',
        icono: 'fas fa-sort-alpha-down',
        titulo: 'Glosario',
      },
      {
        icono: 'fas fa-book',
        titulo: 'Referencias bibliográficas',
        nombreRuta: 'referencias',
      },
      {
        icono: 'fas fa-file-pdf',
        titulo: 'Descargar PDF',
        download: 'downloads/dist.pdf',
      },
      {
        icono: 'fas fa-download',
        titulo: 'Descargar material',
        download: 'downloads/material.zip',
      },
      {
        icono: 'far fa-registered',
        titulo: 'Créditos',
        nombreRuta: 'creditos',
      },
    ],
  },
  glosario: [
    {
      termino: 'Biofertilización',
      significado:
        'Aplicación de microorganismos benéficos que favorecen la disponibilidad de nutrientes para las plantas.',
    },
    {
      termino: 'Bitácora de campo',
      significado:
        'Registro sistemático de actividades, condiciones, mediciones y resultados obtenidos durante intervenciones ambientales.',
    },
    {
      termino: 'Compactación del suelo',
      significado:
        'Disminución del espacio poroso que limita la infiltración, aireación y penetración de raíces.',
    },
    {
      termino: 'Compostaje',
      significado:
        'Proceso aeróbico que transforma residuos orgánicos en abono estabilizado mediante la actividad microbiana.',
    },
    {
      termino: 'Diagnóstico integral',
      significado:
        'Evaluación conjunta de factores biofísicos, productivos y socioeconómicos de una unidad productiva.',
    },
    {
      termino: 'Erosión hídrica',
      significado:
        'Desprendimiento y transporte de partículas del suelo por acción del agua.',
    },
    {
      termino: 'Indicador de seguimiento',
      significado:
        'Medida cuantitativa o cualitativa utilizada para evaluar avances, resultados y cumplimiento de metas.',
    },
    {
      termino: 'Labranza de conservación',
      significado:
        'Prácticas agrícolas que reducen la alteración del suelo y mantienen cobertura superficial.',
    },
    {
      termino: 'Lombricultura',
      significado:
        'Técnica de transformación de residuos orgánicos en humus mediante la actividad de lombrices.',
    },
    {
      termino: 'Materia orgánica del suelo',
      significado:
        'Conjunto de restos biológicos y sustancias orgánicas presentes en diferentes etapas de descomposición.',
    },
    {
      termino: 'Resiliencia del agroecosistema',
      significado:
        'Capacidad para resistir, adaptarse y recuperarse frente a perturbaciones ambientales o productivas.',
    },
    {
      termino: 'Restauración edáfica',
      significado:
        'Conjunto de acciones orientadas a recuperar las propiedades y funciones ecológicas de suelos degradados.',
    },
    {
      termino: 'Salinización',
      significado:
        'Acumulación de sales solubles en el suelo que afecta el desarrollo vegetal.',
    },
    {
      termino: 'Saneamiento rural',
      significado:
        'Conjunto de medidas destinadas al manejo sanitario del agua, los residuos y las excretas.',
    },
    {
      termino: 'Sodificación',
      significado:
        'Incremento del sodio intercambiable que deteriora la estructura y permeabilidad del suelo.',
    },
  ],
  referencias: [
    {
      referencia:
        'Agroempresario. (2018, 19 de marzo). Impacto de la salinización en la zona núcleo.',
      link: 'https://agroempresario.com/publicacion/1291/impacto-de-la-salinizacion-en-la-zona-nucleo/',
    },
    {
      referencia:
        'Agrotendencia TV. (s. f.). Biofertilizantes: Agro en 2 minutos [Video]. YouTube.',
      link: 'https://www.youtube.com/watch?v=Rd6qcICkVSQ',
    },
    {
      referencia:
        'Congreso de la República de Colombia. (1979, 24 de enero). Ley 9 de 1979, por la cual se dictan medidas sanitarias.',
      link: 'https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=1177',
    },
    {
      referencia:
        'Ecosistema de Recursos Educativos Digitales SENA. (s. f.). Técnicas para el análisis de datos [Video]. YouTube.',
      link: 'https://www.youtube.com/watch?v=pjTI4UOgkM8',
    },
    {
      referencia:
        'Facultad de Ciencias y Tecnología, Universidad Isabel I. (2023, 8 de febrero). ¿Cuáles son las técnicas de análisis de datos en Big Data?',
      link: 'https://www.ui1.es/blog-ui1/cuales-son-las-tecnicas-de-analisis-de-datos-en-big-data',
    },
    {
      referencia:
        'Franco Cañas, A. M. (2024). Medición de variables ambientales en agroecosistemas. Servicio Nacional de Aprendizaje.',
      link: 'https://zajuna.sena.edu.co/pdfs/campesena/Medici%C3%B3n%20de%20variables%20ambientales%20en%20agroecosistemas%20-%20Digital.pdf',
    },
    {
      referencia: 'Intagri. (2014). Los biofertilizantes en la agricultura.',
      link: 'https://www.intagri.com/articulos/agricultura-organica/biofertilizantes-en-agricultura',
    },
    {
      referencia:
        'Litoclean. (s. f.). Qué es la remediación de suelos: proceso, técnicas y cuándo es obligatoria.',
      link: 'https://www.litoclean.com/blog/que-es-la-remediacion-de-suelos/',
    },
    {
      referencia:
        'Ministerio de Ambiente y Desarrollo Sostenible. (2015, 17 de marzo). Resolución 631 de 2015, por la cual se establecen los parámetros y los valores límites máximos permisibles en los vertimientos puntuales a cuerpos de aguas superficiales y a los sistemas de alcantarillado público.',
      link: 'https://www.minambiente.gov.co/documento-entidad/resolucion-631-de-2015/',
    },
    {
      referencia:
        'Ministerio de Ambiente y Desarrollo Sostenible. (2021, 23 de noviembre). Resolución 1256 de 2021, por la cual se reglamenta el uso de las aguas residuales y se adoptan otras disposiciones.',
      link: 'https://www.minambiente.gov.co/documento-normativa/resolucion-1256-de-2021/',
    },
    {
      referencia:
        'Ministerio de Ambiente y Desarrollo Sostenible. (s. f.). Evaluación de daños y necesidades ambientales (EDANA).',
      link: 'https://www.minambiente.gov.co/cambio-climatico-y-gestion-del-riesgo/evaluacion-de-danos-y-necesidades-ambientales/',
    },
    {
      referencia:
        'Ministerio de la Protección Social y Ministerio de Ambiente, Vivienda y Desarrollo Territorial. (2007, 22 de junio). Resolución 2115 de 2007, por medio de la cual se señalan características, instrumentos básicos y frecuencias del sistema de control y vigilancia para la calidad del agua para consumo humano.',
      link: 'https://minvivienda.gov.co/normativa/resolucion-2115-2007',
    },
    {
      referencia:
        'Ministerio de Vivienda, Ciudad y Territorio. (2017a, 8 de junio). Resolución 330 de 2017, por la cual se adopta el Reglamento Técnico para el Sector de Agua Potable y Saneamiento Básico (RAS).',
      link: 'https://www.minvivienda.gov.co/normativa/resolucion-0330-2017-0',
    },
    {
      referencia:
        'Ministerio de Vivienda, Ciudad y Territorio. (2017b, 4 de agosto). Resolución 501 de 2017, por la cual se expiden los requisitos técnicos relacionados con composición química e información de tubos, ductos y accesorios de acueducto y alcantarillado.',
      link: 'https://ventanilla.minvivienda.gov.co/es/normativa/resolucion-0501-2017',
    },
    {
      referencia:
        'Ministerio de Vivienda, Ciudad y Territorio. (2018, 8 de noviembre). Resolución 844 de 2018, por la cual se establecen los requisitos técnicos para los proyectos de agua y saneamiento básico de zonas rurales que se adelanten bajo esquemas diferenciales.',
      link: 'https://www.minvivienda.gov.co/normativa/resolucion-0844-2018',
    },
    {
      referencia:
        'Organización de las Naciones Unidas para la Alimentación y la Agricultura. (s. f.). Resiliencia.',
      link: 'https://www.fao.org/agroecology/overview/the-10-elements-of-agroecology/resilience/es',
    },
    {
      referencia:
        'Plataforma Tierra. (2022, 28 de octubre). La pérdida de suelo agrícola triplica a la forestal en España.',
      link: 'https://www.plataformatierra.es/actualidad/erosion-suelo-espana-agricultura-bosque-forestal',
    },
    {
      referencia:
        'Presidencia de la República de Colombia. (2015, 26 de mayo). Decreto 1076 de 2015, por medio del cual se expide el Decreto Único Reglamentario del Sector Ambiente y Desarrollo Sostenible.',
      link: 'https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=78153',
    },
  ],
  creditos: [
    {
      titulo: 'ECOSISTEMA DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Claudia Johanna Gómez Pérez',
          cargo:
            'Profesional 06  <br> Responsable Ecosistema Virtual de Recursos Educativos Digitales  ',
          centro: 'Centro Agroturístico - Regional Santander',
        },
      ],
    },
    {
      titulo: 'CONTENIDO INSTRUCCIONAL',
      autores: [
        {
          nombre: 'Eliana Audrey Manchola Pérez ',
          cargo: 'Experto temático ',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila ',
        },
        {
          nombre: 'Paola Alexandra Moya ',
          cargo: 'Evaluadora instruccional ',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila ',
        },
      ],
    },
    {
      titulo: 'DISEÑO Y DESARROLLO DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'José David Barbosa Losada',
          cargo: 'Diseñador de contenidos digitales',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Henry Alvarez Astudillo',
          cargo: 'Desarrollador <i>full stack</i>',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Alejandro Delgado Acosta ',
          cargo: 'Intérprete lenguaje de señas  ',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Cristhian Giovanni Gordillo Segura ',
          cargo: 'Intérprete lenguaje de señas ',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Juan Pablo Rojas Polania ',
          cargo: 'Animador y productor audiovisual ',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Carlos Eduardo Garavito Parada ',
          cargo: 'Animador y productor audiovisual ',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Maria Carolina Tamayo Lopez ',
          cargo: 'Locución ',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'German Acosta Ramos ',
          cargo: 'Locución ',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
      ],
    },
    {
      titulo: 'VALIDACIÓN RECURSO EDUCATIVO DIGITAL',
      autores: [
        {
          nombre: 'Ricardo Oliveros Zambrano ',
          cargo: 'Validador de recursos educativos digitales',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Aixa Natalia Sendoya Fernández ',
          cargo: 'Validador de recursos educativos digitales',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Daniel Ricardo Mutis Gómez ',
          cargo: 'Evaluador para contenidos inclusivos y accesibles',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Anyerson Wilfredo Pizo Ossa ',
          cargo: 'Evaluador para contenidos inclusivos y accesibles',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
      ],
    },
  ],
  creditosAdicionales: {
    imagenes:
      'Fotografías y vectores tomados de <a href="https://www.freepik.es/" target="_blank">www.freepik.es</a>, <a href="https://www.shutterstock.com/" target="_blank">www.shutterstock.com</a>, <a href="https://unsplash.com/" target="_blank">unsplash.com </a>y <a href="https://www.flaticon.com/" target="_blank">www.flaticon.com</a>',
    creativeCommons:
      'Licencia creative commons CC BY-NC-SA<br><a href="https://creativecommons.org/licenses/by-nc-sa/2.0/" target="_blank">ver licencia</a>',
  },
}
