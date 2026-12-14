import { useSyncExternalStore } from "react";
import { content } from "./data/content";

export type Lang = "es" | "en";

const ui = {
  es: {
    nav: {
      label: "Navegación principal",
      home: "Inicio",
      about: "Sobre mí",
      projects: "Proyectos",
      contact: "Contacto",
      talk: "Hablemos",
      openMenu: "Abrir menú",
      closeMenu: "Cerrar menú",
      switchLang: "Switch to English",
    },
    hero: {
      greeting: "Hola 👋 soy",
      titleLines: ["Desarrollador", "Full Stack"],
      titleAnim: {
        pause: "Pausar animación del título",
        play: "Reanudar animación del título",
        replay: "Repetir animación del título",
      },
      intro:
        "Senior Full Stack Developer en Buenos Aires. Construyo aplicaciones web de punta a punta, del frontend al backend.",
      cta: "Contactame",
      seeProjects: "Ver proyectos",
      stack: "Stack principal",
      stats: {
        dev: "Años como desarrollador",
        it: "Años en el sector TI",
        tools: "Tecnologías y herramientas",
      },
    },
    about: {
      title: "Sobre mí",
      location: "Ubicación",
      experience: "Experiencia",
      skills: "Stack técnico",
      education: "Formación",
    },
    projects: {
      title: "Proyectos destacados",
      intro:
        "Sistemas que diseñé y desarrollé para el sector salud, para operaciones internas y como producto propio.",
      impact: "Impacto:",
      visit: "Ver sitio",
    },
    contact: {
      title: "Hablemos de tu próximo proyecto",
      intro: "Contame qué necesitás construir y te respondo a la brevedad.",
      name: "Nombre",
      email: "Email",
      message: "Mensaje",
      sending: "Enviando…",
      send: "Enviar mensaje",
      success: "¡Mensaje enviado! Te respondo pronto.",
      error:
        "No se pudo enviar el mensaje. Revisá tu conexión e intentá de nuevo.",
    },
    loading: "Cargando recursos...",
    footer: "Construido con React, Three.js y NestJS.",
    backToTop: "Volver arriba",
  },
  en: {
    nav: {
      label: "Main navigation",
      home: "Home",
      about: "About",
      projects: "Projects",
      contact: "Contact",
      talk: "Let's talk",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      switchLang: "Cambiar a español",
    },
    hero: {
      greeting: "Hey 👋 I'm",
      titleLines: ["Full Stack", "Developer"],
      titleAnim: {
        pause: "Pause title animation",
        play: "Resume title animation",
        replay: "Replay title animation",
      },
      intro:
        "Senior Full Stack Developer based in Buenos Aires. I build web applications end to end, from frontend to backend.",
      cta: "Contact me",
      seeProjects: "See projects",
      stack: "Main stack",
      stats: {
        dev: "Years as a developer",
        it: "Years in IT",
        tools: "Technologies and tools",
      },
    },
    about: {
      title: "About me",
      location: "Location",
      experience: "Experience",
      skills: "Tech stack",
      education: "Education",
    },
    projects: {
      title: "Featured projects",
      intro:
        "Systems I designed and built for healthcare, internal operations and my own product.",
      impact: "Impact:",
      visit: "Visit live site",
    },
    contact: {
      title: "Let's talk about your next project",
      intro: "Tell me what you need to build and I'll get back to you shortly.",
      name: "Name",
      email: "Email",
      message: "Message",
      sending: "Sending…",
      send: "Send message",
      success: "Message sent! I'll get back to you soon.",
      error:
        "The message could not be sent. Check your connection and try again.",
    },
    loading: "Loading resources...",
    footer: "Built with React, Three.js and NestJS.",
    backToTop: "Back to top",
  },
} satisfies Record<Lang, unknown>;

// Global language store: no provider needed, every useT() re-renders on change.
let lang: Lang = localStorage.getItem("lang") === "en" ? "en" : "es";
document.documentElement.lang = lang;
const listeners = new Set<() => void>();

export function toggleLang() {
  lang = lang === "es" ? "en" : "es";
  localStorage.setItem("lang", lang);
  document.documentElement.lang = lang;
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
}

export function useT() {
  const current = useSyncExternalStore(subscribe, () => lang);
  return { lang: current, t: ui[current], ...content[current] };
}
