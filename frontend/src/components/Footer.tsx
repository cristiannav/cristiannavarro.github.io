import { useT } from "../i18n";

export function Footer() {
  const { t, profile } = useT();
  const links = [
    { href: profile.github, label: "GitHub" },
    { href: profile.linkedin, label: "LinkedIn" },
  ];
  return (
    <footer className="gutter-content flex flex-col gap-4 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
      <p>
        © {new Date().getFullYear()} {profile.name}. {t.footer}
      </p>
      <ul className="flex gap-6">
        {links.map((l) => (
          <li key={l.label}>
            <a href={l.href} target="_blank" rel="noreferrer" className="hover:text-ink">
              {l.label}
            </a>
          </li>
        ))}
        <li>
          <a href="#hero" className="hover:text-ink">
            {t.backToTop}
          </a>
        </li>
      </ul>
    </footer>
  );
}
