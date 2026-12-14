import { useLayoutEffect, useRef, useSyncExternalStore } from "react";

// Dibujo → relleno, una sola vez por carga de página (ms).
const DRAW = 2650;
const FILL_START = 3100;
const FILL = 700;
const END = FILL_START + FILL;

const ease = (v: number) => 0.5 - 0.5 * Math.cos(Math.PI * Math.min(1, Math.max(0, v)));

const motionQuery = "(prefers-reduced-motion: reduce)";
function usePrefersReducedMotion() {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia(motionQuery);
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia(motionQuery).matches,
  );
}

// Nivel de módulo: sobrevive a re-montajes (cambio de idioma), se reinicia solo al recargar.
let played = false;

/**
 * Anima el título una vez al cargar la página y lo deja relleno.
 * Un único requestAnimationFrame con reloj de tiempo activo: se suspende con la
 * pestaña oculta o el título fuera de pantalla, sin sumar el tiempo suspendido.
 */
export function useDrawIn(resetKey: string) {
  const svgRef = useRef<SVGSVGElement>(null);
  const reduced = usePrefersReducedMotion();
  // El reloj sobrevive al cambio de idioma: el dibujo sigue donde iba con los nuevos contornos.
  const clockRef = useRef(0);

  useLayoutEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const outline = svg.querySelector<SVGGElement>("[data-outline]")!;
    const fill = svg.querySelector<SVGGElement>("[data-fill]")!;

    const showFilled = () => {
      outline.style.opacity = "0";
      fill.style.opacity = "1";
    };
    if (played || reduced) {
      showFilled();
      return;
    }

    const strokes = [...outline.querySelectorAll<SVGPathElement>("path")].map((el) => {
      const len = el.getTotalLength();
      el.style.strokeDasharray = `${len}`;
      return { el, len, delay: Number(el.dataset.delay) };
    });
    const render = (t: number) => {
      for (const s of strokes) {
        const p = ease((t - s.delay) / DRAW);
        s.el.style.strokeDashoffset = `${s.len * (1 - p)}`;
        // Con caps redondeados un trazo de largo 0 igual pinta un punto: se oculta hasta que arranca.
        s.el.style.visibility = p > 0 ? "visible" : "hidden";
      }
      const f = ease((t - FILL_START) / FILL);
      outline.style.opacity = `${1 - f}`;
      fill.style.opacity = `${f}`;
    };

    let last: number | null = null;
    let raf = 0;
    let onScreen = true;

    const frame = (now: number) => {
      if (last !== null) clockRef.current += now - last;
      last = now;
      render(clockRef.current);
      if (clockRef.current >= END) {
        played = true;
        raf = 0;
        stop();
        return;
      }
      raf = requestAnimationFrame(frame);
    };
    const update = () => {
      const run = !document.hidden && onScreen;
      if (run && !raf) {
        last = null;
        raf = requestAnimationFrame(frame);
      } else if (!run && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };
    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      update();
    });
    const stop = () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener("visibilitychange", update);
    };

    render(clockRef.current);
    io.observe(svg);
    document.addEventListener("visibilitychange", update);
    update();
    return stop;
  }, [reduced, resetKey]);

  return svgRef;
}
