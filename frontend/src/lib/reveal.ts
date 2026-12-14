import type { Variants } from "framer-motion";

// Revelado al hacer scroll: una sola vez, cuando el elemento entra un poco en pantalla.
export const ease = [0.23, 1, 0.32, 1] as const;
export const inView = { once: true, margin: "0px 0px -12% 0px" } as const;

export const stagger = (each = 0.06): Variants => ({ hidden: {}, show: { transition: { staggerChildren: each } } });

export const rise: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

/** Props para un contenedor que dispara el revelado de sus hijos. */
export const revealOnView = { initial: "hidden", whileInView: "show", viewport: inView } as const;
