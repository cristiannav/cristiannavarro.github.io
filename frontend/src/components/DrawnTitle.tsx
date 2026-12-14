import type { CSSProperties, Ref } from "react";
import { BASELINE, LINE_HEIGHT, titleGlyphs } from "../data/titleGlyphs";

// Retardo del primer glifo de cada línea y escalonado entre glifos (ms); useDrawIn los lee de data-delay.
const GLYPH_DELAY = 120;
const GLYPH_STEP = 22;

/** Título dibujado con los contornos reales de la tipografía del sitio. */
export function DrawnTitle({
  lines,
  svgRef,
  className = "",
}: {
  lines: string[];
  svgRef: Ref<SVGSVGElement>;
  className?: string;
}) {
  const data = lines.map((l) => titleGlyphs[l]);
  const width = Math.max(...data.map((d) => d.width));
  const height = LINE_HEIGHT * lines.length;

  const glyphs = (mode: "outline" | "fill") =>
    data.map((d, li) => (
      <g key={li} transform={`translate(0 ${BASELINE + li * LINE_HEIGHT})`}>
        {/* Centrado de cada línea en mobile; en desktop (lg) vuelve a alinearse a la izquierda.
            En SVG, los px de un transform CSS equivalen a unidades del viewBox. */}
        <g
          style={{ "--dx": `${(width - d.width) / 2}px` } as CSSProperties}
          className="translate-x-[var(--dx)] lg:translate-x-0"
        >
          {d.glyphs.map((p, gi) =>
            mode === "outline" ? (
              <path key={gi} d={p} data-delay={GLYPH_DELAY + gi * GLYPH_STEP} />
            ) : (
              <path key={gi} d={p} />
            ),
          )}
        </g>
      </g>
    ));

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${width} ${height}`}
      aria-hidden="true"
      focusable="false"
      overflow="visible"
      style={{ width: `${width / 100}em` }}
      className={`block h-auto max-w-full ${className}`}
    >
      <g data-root>
        <g
          data-outline
          fill="none"
          stroke="currentColor"
          strokeWidth={1}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-accent"
          opacity={0}
        >
          {glyphs("outline")}
        </g>
        <g data-fill fill="currentColor">
          {glyphs("fill")}
        </g>
      </g>
    </svg>
  );
}
