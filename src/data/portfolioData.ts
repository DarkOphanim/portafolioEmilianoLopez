import type {
  Project,
  SkillGroup,
  EducationItem,
  LanguageItem,
  SocialLink
} from '../types/portfolio'

export const personalInfo = {
  name: 'Emiliano López',
  fullName: 'Adrián Emiliano López Ávalos',
  role: 'Desarrollador Frontend & Sistemas Embebidos / IoT',
  location: 'Colima, Colima, México',
  email: 'adrianemilianolopezavalos@gmail.com',
  portfolioUrl: 'https://darkophanim.github.io/portafolioEmilianoLopez/',
  githubUrl: 'https://github.com/DarkOphanim',
  linkedinUrl: 'https://www.linkedin.com/in/emiliano-lopez-808685258/',
  avatar: 'images/EmilianoPhoto.webp',
  availability: 'Disponible para prácticas profesionales y posiciones Junior',
  heroSummary:
    'Estudiante de Ingeniería en Tecnologías de Internet en la Universidad de Colima. Construyo aplicaciones web modernas con Vue.js y TypeScript, así como prototipos de hardware e IoT basados en ESP32.',
  cvSummary:
    'Estudiante de Ingeniería en Tecnologías de Internet (Universidad de Colima) con experiencia práctica en desarrollo frontend con Vue 3, TypeScript y Tailwind CSS, así como prototipado de sistemas embebidos en C++ sobre ESP32. Enfocado en arquitectura limpia, validación de datos, control de versiones con Git y trabajo colaborativo disciplinado.',
  aboutParagraphs: [
    'Me apasiona entender cómo funcionan los sistemas desde sus fundamentos: desde la arquitectura de una interfaz web reactiva hasta la comunicación de sensores a nivel de microcontrolador.',
    'Disfruto el trabajo en equipo disciplinado, la resolución metódica de problemas y la mejora continua, manteniendo siempre la mentalidad de seguir aprendiendo en cada proyecto.'
  ]
}

export const socialLinks: SocialLink[] = [
  {
    name: 'GitHub',
    url: 'https://github.com/DarkOphanim',
    icon: 'github'
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/emiliano-lopez-808685258/',
    icon: 'linkedin'
  },
  {
    name: 'Correo',
    url: 'mailto:adrianemilianolopezavalos@gmail.com',
    icon: 'mail'
  }
]

export const skillGroups: SkillGroup[] = [
  {
    category: 'Desarrollo Web & Frontend',
    items: [
      'Vue 3 (Composition API)',
      'TypeScript',
      'JavaScript (ES6+)',
      'HTML5 Semántico',
      'CSS3 / Tailwind CSS',
      'Validación con Zod'
    ]
  },
  {
    category: 'Sistemas Embebidos & IoT',
    items: [
      'ESP32',
      'C++ (Arduino)',
      'Protocolo MQTT',
      'Sensores I2C / Ultrasónicos',
      'Pantallas OLED / LCD'
    ]
  },
  {
    category: 'Herramientas & Entorno',
    items: ['Git & GitHub', 'Docker', 'Linux (Mint)', 'Vite', 'pnpm', 'APIs REST']
  }
]

export const languagesList: LanguageItem[] = [
  { language: 'Español', level: 'Nativo' },
  { language: 'Inglés', level: 'B2 (Intermedio-Alto — lectura técnica, documentación y comunicación profesional)' }
]

export const projects: Project[] = [
  {
    id: 'talent-udc',
    title: 'Plataforma de Reclutamiento Talent UdC',
    description:
      'Desarrollo de vistas, tarjetas de vacantes y formularios basados en roles (egresados, empresas y administradores) para la vinculación laboral universitaria.',
    cvBullets: [
      'Desarrollé vistas modulares, tarjetas de vacantes y formularios dinámicos por rol (egresados, empresas y administradores) con Vue.js y TypeScript.',
      'Implementé validación estricta de formularios mediante esquemas Zod para garantizar la integridad de los datos.'
    ],
    category: 'web',
    tags: ['Vue.js', 'TypeScript', 'Tailwind CSS', 'Zod'],
    image: 'images/UniversityOfColima.webp',
    featured: true
  },
  {
    id: 'ubl-iot',
    title: 'UBL (Un Buen Lugar) — Monitoreo Ambiental IoT',
    description:
      'Sistema embebido con ESP32 para monitoreo de condiciones ambientales en aulas universitarias utilizando sensores digitales, almacenamiento JSON local y mensajería MQTT.',
    cvBullets: [
      'Colaboré en la arquitectura hardware/software de un nodo IoT sobre ESP32 con sensores ambientales, almacenamiento estructurado en JSON y telemetría MQTT.'
    ],
    category: 'iot',
    tags: ['ESP32', 'MQTT', 'JSON', 'IoT'],
    image: 'images/Programming.webp',
    featured: true
  },
  {
    id: 'stls-traffic',
    title: 'Smart Traffic Light System (STLS)',
    description:
      'Maqueta automatizada de semáforo inteligente con detección vehicular mediante sensores ultrasónicos HC-SR04 y priorización dinámica de flujo con LEDs RGB PWM.',
    cvBullets: [
      'Programé en C++ sobre ESP32 un sistema de control de tráfico inteligente con detección vehicular mediante doble sensor ultrasónico HC-SR04 y señales PWM.'
    ],
    category: 'iot',
    tags: ['ESP32', 'C++', 'Sensores HC-SR04', 'Hardware'],
    image: 'images/Order.webp',
    featured: true
  },
  {
    id: 'encriptador-alura',
    title: 'Encriptador de Texto',
    description:
      'Aplicación web interactiva para cifrado y descifrado de mensajes con validación de caracteres y copiado rápido al portapapeles. Proyecto del programa Oracle ONE.',
    cvBullets: [
      'Construí una aplicación web responsiva en JavaScript puro con validación de entradas y copiado rápido al portapapeles.'
    ],
    category: 'web',
    tags: ['HTML5', 'CSS3', 'JavaScript'],
    image: 'images/Encriptador.webp',
    repoUrl: 'https://github.com/DarkOphanim/Encriptador',
    demoUrl: 'https://darkophanim.github.io/Encriptador/'
  },
  {
    id: 'complicador-pass',
    title: 'Complicador de Contraseñas',
    description:
      'Herramienta web enfocada en seguridad básica para transformar y fortalecer contraseñas aplicando reglas de complejidad.',
    category: 'web',
    tags: ['JavaScript', 'CSS3', 'Seguridad Web'],
    image: 'images/Complicador.webp',
    repoUrl: 'https://github.com/DarkOphanim/ComplicadorDeContrasenhas',
    demoUrl: 'https://darkophanim.github.io/ComplicadorDeContrasenhas/'
  }
]

export const educationList: EducationItem[] = [
  {
    institution: 'Universidad de Colima (UdC)',
    degree: 'Ingeniería en Tecnologías de Internet',
    period: 'En curso',
    status: 'Estudiante activo',
    logo: 'images/UniversityOfColima.webp'
  },
  {
    institution: 'Oracle Next Education (ONE) — Alura Latam',
    degree: 'Especialización en Desarrollo Front-End',
    period: 'Graduado',
    status: 'Certificación completada',
    logo: 'images/AluraOracleLogo.webp'
  }
]