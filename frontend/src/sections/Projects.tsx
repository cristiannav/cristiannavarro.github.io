import { Section } from "../components/Section";
import { ArrowUpRight } from "../components/Icons";
import { useT } from "../i18n";
import type { Project } from "../data/types";

// En los datos, `impact` guarda la URL cuando el proyecto está publicado.
const isUrl = (s: string) => s.startsWith("https://");

function Stack({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((s) => (
        <li
          key={s}
          className="rounded-full bg-white px-3 py-1 text-xs font-medium"
        >
          {s}
        </li>
      ))}
    </ul>
  );
}

function Featured({ p }: { p: Project }) {
  const { t } = useT();
  const live = isUrl(p.impact);
  return (
    <article className="group grid gap-6 rounded-[2rem] bg-mist p-3 sm:p-4 lg:grid-cols-12 lg:gap-8">
      <div className="overflow-hidden rounded-[1.5rem] lg:col-span-7">
        <img
          src={p.image}
          alt={p.title}
          loading="lazy"
          width={1555}
          height={883}
          className="aspect-[16/10] h-full w-full object-cover object-top transition-transform duration-500 ease-out-strong group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-col justify-center gap-5 px-3 pb-4 lg:col-span-5 lg:px-4 lg:pb-0">
        <h3 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {p.title}
        </h3>
        <p className="text-lg font-light leading-relaxed text-muted">
          {p.description}
        </p>
        {!live && (
          <p className="leading-relaxed text-muted">
            <span className="font-medium text-ink">{t.projects.impact}</span>{" "}
            {p.impact}
          </p>
        )}
        <Stack items={p.stack} />
        {live && (
          <a
            href={p.impact}
            target="_blank"
            rel="noreferrer"
            className="btn mt-2 self-start bg-ink pr-2 text-white"
          >
            {t.projects.visit}
            <span className="grid h-9 w-9 place-items-center rounded-full bg-accent text-ink transition-transform duration-200 ease-out-strong group-hover:rotate-45">
              <ArrowUpRight width={18} height={18} />
            </span>
          </a>
        )}
      </div>
    </article>
  );
}

function Card({ p }: { p: Project }) {
  const { t } = useT();
  return (
    <article className="flex flex-col">
      <img
        src={p.image}
        alt={p.title}
        loading="lazy"
        width={1200}
        height={800}
        className="aspect-[16/10] w-full rounded-[1.5rem] bg-mist object-cover"
      />
      <h3 className="mt-6 text-xl font-semibold tracking-tight sm:text-2xl">
        {p.title}
      </h3>
      <p className="mt-2 leading-relaxed text-muted">{p.description}</p>
      <p className="mt-3 leading-relaxed text-muted">
        <span className="font-medium text-ink">{t.projects.impact}</span>{" "}
        {p.impact}
      </p>
      <ul className="mt-5 flex flex-wrap gap-2">
        {p.stack.map((s) => (
          <li key={s} className="chip text-xs font-medium">
            {s}
          </li>
        ))}
      </ul>
    </article>
  );
}

export function Projects() {
  const { t, projects } = useT();
  const [featured, ...rest] = projects;
  return (
    <Section id="projects" title={t.projects.title} flushTop>
      <Featured p={featured} />
      <div className="mt-16 grid gap-x-8 gap-y-14 md:grid-cols-2">
        {rest.map((p) => (
          <Card key={p.image} p={p} />
        ))}
      </div>
    </Section>
  );
}
