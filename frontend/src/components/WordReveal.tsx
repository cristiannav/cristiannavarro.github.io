import { useState } from "react";
import { motion, type Variants } from "framer-motion";
import { ease, revealOnView, stagger } from "../lib/reveal";

const word: Variants = {
  hidden: { opacity: 0, y: "0.35em", filter: "blur(6px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.55, ease } },
};

/**
 * Texto que aparece palabra por palabra al entrar en pantalla.
 * Una vez revelado se renderiza como texto plano: cambiar de idioma solo
 * reemplaza el texto, sin repetir la animación ni dejar palabras ocultas.
 */
export function WordReveal({
  text,
  as = "p",
  className = "",
  id,
}: {
  text: string;
  as?: "p" | "h2";
  className?: string;
  id?: string;
}) {
  const [revealed, setRevealed] = useState(false);
  const Tag = as === "h2" ? motion.h2 : motion.p;
  const words = text.split(" ");
  // Escalonado total ~1 s sin importar el largo del texto.
  const each = Math.min(0.08, 1 / words.length);
  return (
    <Tag
      id={id}
      {...revealOnView}
      variants={stagger(each)}
      onAnimationComplete={(def) => def === "show" && setRevealed(true)}
      className={className}
    >
      {revealed
        ? text
        : words.map((w, i) => (
            <span key={i}>
              <motion.span variants={word} className="inline-block">
                {w}
              </motion.span>
              {i < words.length - 1 && " "}
            </span>
          ))}
    </Tag>
  );
}
