import { motion } from "framer-motion";
import { Block, Section } from "../components/Section";
import { WordReveal } from "../components/WordReveal";
import { revealOnView, rise } from "../lib/reveal";
import { ArrowUpRight } from "../components/Icons";
import { useT } from "../i18n";
import { Experience } from "./Experience";
import { Skills } from "./Skills";
import { Education } from "./Education";

export function About() {
  const { t, profile } = useT();
  const links = [
    { href: profile.github, label: "GitHub" },
    { href: profile.linkedin, label: "LinkedIn" },
  ];
  return (
    <Section id="about" title={t.about.title} revealTitle>
      <div className="grid gap-10 pb-14 lg:grid-cols-12 lg:gap-8 lg:pb-20">
        <WordReveal
          text={profile.summary}
          className="text-xl font-light leading-relaxed sm:text-2xl sm:leading-relaxed lg:col-span-8 lg:col-start-5"
        />
        <motion.div
          {...revealOnView}
          variants={rise}
          className="flex flex-wrap items-center gap-x-8 gap-y-4 lg:col-span-8 lg:col-start-5"
        >
          <p className="text-muted">
            {t.about.location}:{" "}
            <span className="text-ink">{profile.location}</span>
          </p>
          <ul className="flex gap-2">
            {links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-1.5 rounded-full bg-mist px-4 py-2 text-sm font-medium transition hover:bg-line active:scale-[0.97]"
                >
                  {l.label}
                  <ArrowUpRight
                    width={16}
                    height={16}
                    className="transition-transform duration-200 ease-out-strong group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      <Block title={t.about.skills}>
        <Skills />
      </Block>
      <Block title={t.about.experience}>
        <Experience />
      </Block>
      <Block title={t.about.education}>
        <Education />
      </Block>
    </Section>
  );
}
