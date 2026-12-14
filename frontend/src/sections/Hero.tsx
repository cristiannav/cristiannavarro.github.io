import { motion, type Variants } from "framer-motion";
import { useT } from "../i18n";
import { DrawnTitle } from "../components/DrawnTitle";
import { useDrawIn } from "../hooks/useDrawIn";

const ease = [0.23, 1, 0.32, 1] as const;
const group: Variants = { show: { transition: { staggerChildren: 0.07 } } };
const item: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

export function Hero() {
  const { t, profile } = useT();
  const firstName = profile.name.split(" ")[0];
  const titleRef = useDrawIn(t.hero.titleLines.join("|"));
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
          <motion.div variants={group} className="text-center lg:col-span-7 lg:text-left">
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
              <DrawnTitle lines={t.hero.titleLines} svgRef={titleRef} className="mx-auto lg:mx-0" />
            </h1>
            <motion.div
              variants={item}
              className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:mt-12 lg:justify-start"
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
            className="relative mx-auto w-full max-w-[22rem] lg:col-span-5 lg:mr-0 [@media(orientation:landscape)_and_(max-height:500px)]:max-w-[14rem]"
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
            className="mx-auto max-w-lg text-center text-lg font-light leading-relaxed text-neutral-400 lg:col-span-5 lg:mx-0 lg:text-left"
          >
            {t.hero.intro}
          </motion.p>
          <dl className="grid grid-cols-2 gap-4 sm:gap-8 lg:col-span-7">
            {stats.map((s) => (
              <motion.div
                variants={item}
                key={s.value}
                className="flex flex-col border-b border-white/20 pb-3 text-center lg:text-left"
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
