export type JourneyCardId =
  | "origin"
  | "sicap"
  | "awards"
  | "averyn"
  | "sie"
  | "building";
export type JourneyCard = {
  id: JourneyCardId;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  rotation: number;
  image?: { src: string; alt: string };
  status?: string;
};

// The optional image fields are integration points for verified archive material.
// Typographic compositions stand in for absent historical photos, never fake proof.
export const journeyCards: readonly JourneyCard[] = [
  {
    id: "origin",
    number: "01",
    title: "2022",
    subtitle: "Where it started.",
    rotation: -8,
    description:
      "El año en el que comencé a construir mis primeras experiencias digitales y proyectos web.",
  },
  {
    id: "sicap",
    number: "02",
    title: "SICAP",
    subtitle: "Beyond the screen.",
    rotation: 6,
    description:
      "Desarrollo de soluciones que conectan software, hardware y simulación en entornos de capacitación.",
    image: {
      src: "/projects/sicap/image/hardware-1f14164fac85.webp",
      alt: "Prototipo real de SICAP: maniquí de entrenamiento y electrónica.",
    },
  },
  {
    id: "awards",
    number: "03",
    title: "2×",
    subtitle: "Award-winning projects.",
    rotation: -4,
    description:
      "Dos reconocimientos consecutivos como Mejor Proyecto de Aula en ExpoSoftware UPC. Reconocimiento al trabajo en equipo, la innovación y el desarrollo de proyectos tecnológicos.",
  },
  {
    id: "averyn",
    number: "04",
    title: "Averyn",
    subtitle: "Building digital trust.",
    rotation: 7,
    description:
      "Construcción de soluciones de verificación de identidad que integran diferentes tecnologías biométricas.",
    image: {
      src: "/collection/averyn-symbol.webp",
      alt: "Isotipo original de Averyn.",
    },
  },
  {
    id: "sie",
    number: "05",
    title: "SIE",
    subtitle: "Engineering at scale.",
    rotation: -6,
    description:
      "Diseño y desarrollo de un sistema institucional orientado al seguimiento de egresados, con una arquitectura modular y extensible.",
    status: "En desarrollo",
  },
  {
    id: "building",
    number: "06",
    title: "Always Building",
    subtitle: "Curiosity never ends.",
    rotation: 5,
    description:
      "Una mentalidad orientada a comprender, experimentar, diseñar y construir mejores soluciones.",
    image: { src: "/img/hero-retrato.webp", alt: "Retrato de Daniel Turizo." },
  },
];
