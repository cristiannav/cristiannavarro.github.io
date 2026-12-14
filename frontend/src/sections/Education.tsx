import { useT } from "../i18n";

export function Education() {
  const { education } = useT();
  return (
    <ul className="border-b border-line">
      {education.map((e) => (
        <li
          key={e.title}
          className="grid gap-1 border-t border-line py-5 first:border-t-0 sm:grid-cols-[10rem_1fr] sm:gap-6"
        >
          <span className="text-sm text-muted sm:pt-0.5">{e.period}</span>
          <span>
            <span className="block font-semibold">{e.title}</span>
            <span className="block text-muted">{e.institution}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
