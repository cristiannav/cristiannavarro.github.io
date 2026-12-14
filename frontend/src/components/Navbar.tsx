import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { toggleLang, useT } from "../i18n";
import { Chat, Close, Menu } from "./Icons";

const sections = ["hero", "about", "projects", "contact"] as const;
type SectionId = (typeof sections)[number];

/** Devuelve la sección que cruza la mitad de la pantalla. */
function useActiveSection() {
  const [active, setActive] = useState<SectionId>("hero");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id as SectionId);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
  return active;
}

const pillSpring = { type: "spring", duration: 0.45, bounce: 0.15 } as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection();
  const { lang, t, profile } = useT();
  const labels: Record<SectionId, string> = {
    hero: t.nav.home,
    about: t.nav.about,
    projects: t.nav.projects,
    contact: t.nav.contact,
  };
  const close = () => setOpen(false);

  return (
    <header className="gutter-shell sticky top-0 z-50 bg-white/85 backdrop-blur-md sm:rounded-t-[2.5rem]">
      <nav
        aria-label={t.nav.label}
        className="flex items-center justify-between gap-4 py-4 lg:py-6"
      >
        <a
          href="#hero"
          onClick={close}
          aria-label={`${profile.name}, ${t.nav.home}`}
          className="grid h-12 w-12 place-items-center rounded-full bg-ink text-sm font-bold tracking-tight text-accent transition-transform duration-150 ease-out-strong active:scale-[0.97]"
        >
          CN
        </a>

        <ul className="hidden items-center gap-1.5 md:flex">
          {sections.map((id) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? "location" : undefined}
                className="relative block rounded-full bg-mist px-5 py-2.5 text-sm transition-colors hover:bg-line"
              >
                {active === id && (
                  <motion.span
                    layoutId="nav-pill"
                    transition={pillSpring}
                    className="absolute inset-0 rounded-full bg-accent"
                  />
                )}
                <span className="relative">{labels[id]}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLang}
            aria-label={t.nav.switchLang}
            title={t.nav.switchLang}
            className="h-11 rounded-full bg-mist px-4 text-sm font-medium transition hover:bg-line active:scale-[0.97]"
          >
            {lang === "es" ? "EN" : "ES"}
          </button>
          <a href="#contact" className="btn-outline hidden py-2.5 sm:inline-flex">
            <Chat width={18} height={18} />
            {t.nav.talk}
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="grid h-11 w-11 place-items-center rounded-full bg-ink text-white transition active:scale-[0.97] md:hidden"
          >
            {open ? <Close /> : <Menu />}
          </button>
        </div>
      </nav>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
            className="overflow-hidden md:hidden"
          >
            <ul className="flex flex-col gap-2 pb-5">
              {sections.map((id) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={close}
                    aria-current={active === id ? "location" : undefined}
                    className={`block rounded-2xl px-5 py-3.5 text-base ${
                      active === id ? "bg-accent" : "bg-mist"
                    }`}
                  >
                    {labels[id]}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
