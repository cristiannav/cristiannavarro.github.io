import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { revealOnView, rise } from "../lib/reveal";
import { WordReveal } from "./WordReveal";

interface SectionProps {
  id: string;
  title: string;
  intro?: string;
  /** Quita el espacio superior; mantiene el inferior. */
  flushTop?: boolean;
  /** Anima el título palabra por palabra al entrar en pantalla. */
  revealTitle?: boolean;
  children: ReactNode;
}

/** Sección clara: título a la izquierda, bajada alineada a la columna de contenido. */
export function Section({ id, title, intro, flushTop = false, revealTitle = false, children }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`gutter-content scroll-mt-24 ${flushTop ? "pb-20 lg:pb-24" : "py-20 lg:py-24"}`}
    >
      <div className="mb-12 grid gap-6 lg:mb-16 lg:grid-cols-12 lg:gap-8">
        {revealTitle ? (
          <WordReveal as="h2" id={`${id}-title`} text={title} className="text-[clamp(2.25rem,4.5vw,3.75rem)] font-semibold leading-[1.04] tracking-tight lg:col-span-5" />
        ) : (
          <h2 id={`${id}-title`} className="text-[clamp(2.25rem,4.5vw,3.75rem)] font-semibold leading-[1.04] tracking-tight lg:col-span-5">
            {title}
          </h2>
        )}
        {intro && (
          <p className="max-w-xl self-end text-lg font-light leading-relaxed text-muted lg:col-span-6 lg:col-start-7">
            {intro}
          </p>
        )}
      </div>
      {children}
    </section>
  );
}

/** Fila de contenido: etiqueta en 4 columnas, contenido en 8. */
export function Block({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="grid gap-6 border-t border-line py-10 lg:py-12 xl:grid-cols-12 xl:gap-8">
      <motion.h3 {...revealOnView} variants={rise} className="text-xl font-semibold xl:col-span-4">
        {title}
      </motion.h3>
      <div className="xl:col-span-8">{children}</div>
    </div>
  );
}
