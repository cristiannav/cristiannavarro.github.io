import type { Ref } from "react";
import { BASELINE, LINE_HEIGHT, titleGlyphs } from "../data/titleGlyphs";
import { Pause, Play, Replay } from "./Icons";

// Retardo del primer glifo de cada línea y escalonado entre glifos (ms); el hook los lee de data-delay.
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
        {d.glyphs.map((p, gi) =>
          mode === "outline" ? (
            <path key={gi} d={p} data-delay={GLYPH_DELAY + gi * GLYPH_STEP} />
          ) : (
            <path key={gi} d={p} />
          ),
        )}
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

export function LoopControls({
  paused,
  reduced,
  toggle,
  replay,
  labels,
  className = "",
}: {
  paused: boolean;
  reduced: boolean;
  toggle: () => void;
  replay: () => void;
  labels: { pause: string; play: string; replay: string };
  className?: string;
}) {
  const btn =
    "grid h-8 w-8 place-items-center rounded-full bg-white/5 text-white/60 transition hover:bg-white/10 hover:text-white active:scale-[0.97] disabled:pointer-events-none disabled:opacity-30";
  const toggleLabel = paused ? labels.play : labels.pause;
  return (
    <div className={`flex gap-1.5 ${className}`}>
      <button type="button" onClick={toggle} disabled={reduced} aria-label={toggleLabel} title={toggleLabel} className={btn}>
        {paused ? <Play width={14} height={14} /> : <Pause width={14} height={14} />}
      </button>
      <button type="button" onClick={replay} disabled={reduced} aria-label={labels.replay} title={labels.replay} className={btn}>
        <Replay width={14} height={14} />
      </button>
    </div>
  );
}
