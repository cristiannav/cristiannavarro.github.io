import { useT } from "../i18n";

export function Skills() {
  const { skills } = useT();
  return (
    <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
      {skills.map((cat) => (
        <div key={cat.category}>
          <h4 className="mb-3 text-sm font-medium text-muted">{cat.category}</h4>
          <ul className="flex flex-wrap gap-2">
            {cat.items.map((item) => (
              <li key={item} className="chip">
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
