import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "../components/Icons";
import { revealOnView, rise, stagger } from "../lib/reveal";
import { useT } from "../i18n";

/** Línea de tiempo en acordeón: el puesto actual abre por defecto. */
export function Experience() {
  const { experience } = useT();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <motion.ul {...revealOnView} variants={stagger()} className="border-b border-line">
      {experience.map((exp, i) => {
        const isOpen = open === i;
        const panelId = `exp-panel-${i}`;
        return (
          <motion.li key={exp.company} variants={rise} className="border-t border-line first:border-t-0">
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpen(isOpen ? null : i)}
              className="group grid w-full grid-cols-[1fr_auto] items-start gap-x-6 gap-y-1 py-5 text-left sm:grid-cols-[10rem_1fr_auto]"
            >
              <span className="col-span-2 text-sm text-muted sm:col-span-1 sm:pt-0.5">{exp.period}</span>
              <span>
                <span className="block font-semibold">{exp.role}</span>
                <span className="block text-muted">
                  {exp.company}, {exp.location}
                </span>
              </span>
              <span
                className={`grid h-9 w-9 place-items-center rounded-full transition duration-200 ease-out-strong ${
                  isOpen ? "rotate-45 bg-accent" : "bg-mist group-hover:bg-line"
                }`}
              >
                <Plus width={18} height={18} />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                  className="overflow-hidden"
                >
                  <div className="pb-6 sm:pl-[11.5rem] sm:pr-14">
                    <ul className="list-disc space-y-2 pl-5 leading-relaxed text-muted marker:text-ink/40">
                      {exp.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {exp.stack.map((s) => (
                        <li key={s} className="chip">
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.li>
        );
      })}
    </motion.ul>
  );
}
