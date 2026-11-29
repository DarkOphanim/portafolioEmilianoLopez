import type { Project, SkillGroup, EducationItem, SocialLink } from '../types/portfolio'

export const personalInfo = {
  name: 'Emiliano López',
  role: 'Desarrollador Frontend & Sistemas Embebidos / IoT',
  location: 'Colima, México',
  email: 'adrianemilianolopezavalos@gmail.com',
  avatar: '/images/EmilianoPhoto.webp',
  availability: 'Disponible para prácticas profesionales y posiciones Junior',
  heroSummary:
    'Estudiante de Ingeniería en Tecnologías de Internet en la Universidad de Colima. Construyo aplicaciones web modernas con Vue.js y TypeScript, así como prototipos de hardware e IoT basados en ESP32.',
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
    items: ['Vue 3', 'TypeScript', 'JavaScript (ES6+)', 'HTML5 Semántico', 'CSS3 / Tailwind CSS', 'Validación con Zod']
  },
  {
    category: 'Sistemas Embebidos & IoT',
    items: ['ESP32', 'C++ (Arduino)', 'MicroPython', 'Protocolo MQTT', 'Sensores I2C / Ultrasónicos', 'Pantallas OLED / LCD']
  },
  {
    category: 'Herramientas & Entorno',
    items: ['Git & GitHub', 'Docker', 'Linux (Mint)', 'Vite', 'pnpm', 'APIs REST']
  }
]

export const projects: Project[] = [
  {
    id: 'talent-udc',
    title: 'Plataforma de Reclutamiento Talent UdC',
    description:
      'Desarrollo de vistas, tarjetas de vacantes y formularios basados en roles (egresados, empresas y administradores) para la vinculación laboral universitaria.',
    category: 'web',
    tags: ['Vue.js', 'TypeScript', 'Tailwind CSS', 'Zod'],
    image: '/images/UniversityOfColima.webp',
    featured: true
  },
  {
    id: 'ubl-iot',
    title: 'UBL (Un Buen Lugar) — Monitoreo Ambiental IoT',
    description:
      'Sistema embebido con ESP32 para monitoreo de condiciones ambientales en aulas universitarias utilizando sensores digitales, almacenamiento JSON local y mensajería MQTT.',
    category: 'iot',
    tags: ['ESP32', 'MicroPython', 'MQTT', 'IoT'],
    image: '/images/Programming.webp',
    featured: true
  },
  {
    id: 'stls-traffic',
    title: 'Smart Traffic Light System (STLS)',
    description:
      'Maqueta automatizada de semáforo inteligente con detección vehicular mediante sensores ultrasónicos HC-SR04 y priorización dinámica de flujo con LEDs RGB PWM.',
    category: 'iot',
    tags: ['ESP32', 'C++', 'Sensores HC-SR04', 'Hardware'],
    image: '/images/Order.webp',
    featured: true
  },
  {
    id: 'encriptador-alura',
    title: 'Encriptador de Texto',
    description:
      'Aplicación web interactiva para cifrado y descifrado de mensajes con validación de caracteres y copiado rápido al portapapeles. Proyecto del programa Oracle ONE.',
    category: 'web',
    tags: ['HTML5', 'CSS3', 'JavaScript'],
    image: '/images/Encriptador.webp',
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
    image: '/images/Complicador.webp',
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
    logo: '/images/UniversityOfColima.webp'
  },
  {
    institution: 'Oracle Next Education (ONE) — Alura Latam',
    degree: 'Especialización en Desarrollo Front-End',
    period: 'Graduado',
    status: 'Completado',
    logo: '/images/AluraOracleLogo.webp'
  }
]