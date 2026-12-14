import { useT } from "../i18n";

export function Footer() {
  const { t, profile } = useT();
  return (
    <footer className="gutter-content flex flex-col gap-4 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
      <p>
        © {new Date().getFullYear()} {profile.name}. {t.footer}
      </p>
    </footer>
  );
}
