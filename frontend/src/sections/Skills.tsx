import { motion } from "framer-motion";
import { useT } from "../i18n";
import { revealOnView, rise, stagger } from "../lib/reveal";

export function Skills() {
  const { skills } = useT();
  return (
    <motion.div {...revealOnView} variants={stagger(0.08)} className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
      {skills.map((cat) => (
        <motion.div key={cat.category} variants={rise}>
          <h4 className="mb-3 text-sm font-medium text-muted">{cat.category}</h4>
          <ul className="flex flex-wrap gap-2">
            {cat.items.map((item) => (
              <li key={item} className="chip">
                {item}
              </li>
            ))}
          </ul>
        </motion.div>
      ))}
    </motion.div>
  );
}
