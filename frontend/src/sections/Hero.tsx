//import { useState } from "react";
import { motion, type Variants } from "framer-motion";
import { useT } from "../i18n";
import { DrawnTitle } from "../components/DrawnTitle";
import { useDrawLoop } from "../hooks/useDrawLoop";

/*const stack = [
  { slug: "react", name: "React" },
  { slug: "typescript", name: "TypeScript" },
  { slug: "nodedotjs", name: "Node.js" },
  { slug: "nestjs", name: "NestJS" },
  { slug: "docker", name: "Docker" },
  { slug: "linux", name: "Linux" },
];*/

const ease = [0.23, 1, 0.32, 1] as const;
const group: Variants = { show: { transition: { staggerChildren: 0.07 } } };
const item: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

/** Tarjeta "Stack principal": el ícono resaltado sigue al puntero y nombra la tecnología. */
/*function StackCard({ label }: { label: string }) {
  const [active, setActive] = useState(stack[0].slug);
  const current = stack.find((s) => s.slug === active)!;
  return (
    <div className="rounded-3xl border border-white/10 bg-ink-soft/90 p-5 backdrop-blur-md">
      <p className="text-center text-sm text-neutral-300">
        {label}: <span className="font-medium text-white">{current.name}</span>
      </p>
      <ul
        className="mt-4 grid grid-cols-3 justify-items-center gap-2.5"
        onMouseLeave={() => setActive(stack[0].slug)}
      >
        {stack.map((s) => (
          <li
            key={s.slug}
            onMouseEnter={() => setActive(s.slug)}
            className="relative grid h-12 w-12 place-items-center rounded-full border border-white/15"
          >
            {active === s.slug && (
              <motion.span
                layoutId="stack-highlight"
                transition={{ type: "spring", duration: 0.4, bounce: 0.15 }}
                className="absolute inset-0 rounded-full bg-white"
              />
            )}
            <img
              src={`/icons/${s.slug}.svg`}
              alt={s.name}
              width={20}
              height={20}
              className={`relative transition-[filter] duration-200 ${active === s.slug ? "invert" : ""}`}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}*/

export function Hero() {
  const { t, profile } = useT();
  const firstName = profile.name.split(" ")[0];
  const loop = useDrawLoop(t.hero.titleLines.join("|"));
  const stats = [
    { value: "6+", label: t.hero.stats.dev },
    { value: "10+", label: t.hero.stats.it },
  ];

  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="panel-dark relative scroll-mt-24 py-10 sm:py-14 lg:py-16"
    >
      <motion.div initial="hidden" animate="show" variants={group}>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <motion.div variants={group} className="lg:col-span-7">
            <motion.p
              variants={item}
              className="text-xl font-medium text-accent sm:text-2xl lg:text-[1.75rem]"
            >
              {t.hero.greeting} {firstName}
            </motion.p>
            <h1
              id="hero-title"
              className="mt-4 text-[clamp(2.4rem,5.6vw,5.75rem)] lg:mt-6"
            >
              <span className="sr-only">{t.hero.titleLines.join(" ")}</span>
              <DrawnTitle lines={t.hero.titleLines} svgRef={loop.svgRef} />
            </h1>
            <motion.div
              variants={item}
              className="mt-8 flex flex-wrap items-center gap-3 lg:mt-12"
            >
              <a href="#contact" className="btn-primary">
                {t.hero.cta}
              </a>
              <a href="#projects" className="btn-ghost-dark">
                {t.hero.seeProjects}
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            variants={{
              hidden: { opacity: 0, scale: 0.96 },
              show: {
                opacity: 1,
                scale: 1,
                transition: { duration: 0.9, ease },
              },
            }}
            className="relative mx-auto w-full max-w-[22rem] lg:col-span-5 lg:mr-0"
          >
            <img
              src={profile.photo}
              alt={profile.name}
              width={400}
              height={400}
              fetchPriority="high"
              className="aspect-[4/5] w-full rounded-[1.75rem] object-cover ring-1 ring-white/10"
            />
          </motion.div>
        </div>

        <motion.div
          variants={group}
          className="mt-14 grid items-end gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-8"
        >
          <motion.p
            variants={item}
            className="max-w-sm text-lg font-light leading-relaxed text-neutral-400 lg:col-span-5"
          >
            {t.hero.intro}
          </motion.p>
          <dl className="grid grid-cols-2 gap-4 sm:gap-8 lg:col-span-7">
            {stats.map((s) => (
              <motion.div
                variants={item}
                key={s.label}
                className="flex flex-col border-b border-white/20 pb-3"
              >
                <dt className="text-sm text-neutral-300 sm:text-base">
                  {s.label}
                </dt>
                <dd className="order-first mb-2 text-[clamp(2rem,3.6vw,3.25rem)] font-medium leading-none tracking-tight">
                  {s.value}
                </dd>
              </motion.div>
            ))}
          </dl>
        </motion.div>
      </motion.div>
    </section>
  );
}
