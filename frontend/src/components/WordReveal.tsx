import { motion, type Variants } from "framer-motion";
import { ease, revealOnView, stagger } from "../lib/reveal";

const word: Variants = {
  hidden: { opacity: 0, y: "0.35em", filter: "blur(6px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.55, ease } },
};

/** Texto que aparece palabra por palabra al entrar en pantalla. */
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
  const Tag = as === "h2" ? motion.h2 : motion.p;
  const words = text.split(" ");
  // Escalonado total ~1 s sin importar el largo del texto.
  const each = Math.min(0.08, 1 / words.length);
  return (
    <Tag key={text} id={id} {...revealOnView} variants={stagger(each)} className={className}>
      {words.map((w, i) => (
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
