import { useCallback, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";

// Ciclo dibujo → relleno → pausa → fundido (ms).
const CYCLE = 5600;
const DRAW = 2650;
const FILL_START = 3100;
const FILL = 700;
const FADE_START = 5000;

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

/**
 * Controlador del loop: un único requestAnimationFrame con reloj de tiempo activo.
 * Se suspende con la pestaña oculta, el título fuera de pantalla o pausa manual,
 * y al reanudar no suma el tiempo suspendido.
 */
export function useDrawLoop(resetKey: string) {
  const svgRef = useRef<SVGSVGElement>(null);
  const reduced = usePrefersReducedMotion();
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);
  const api = useRef<{ update: () => void; replay: () => void } | null>(null);

  useLayoutEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const root = svg.querySelector<SVGGElement>("[data-root]")!;
    const outline = svg.querySelector<SVGGElement>("[data-outline]")!;
    const fill = svg.querySelector<SVGGElement>("[data-fill]")!;
    const strokes = [...outline.querySelectorAll<SVGPathElement>("path")].map((el) => {
      const len = el.getTotalLength();
      el.style.strokeDasharray = `${len}`;
      return { el, len, delay: Number(el.dataset.delay) };
    });

    const render = (t: number) => {
      const phase = t % CYCLE;
      for (const s of strokes) {
        const p = ease((phase - s.delay) / DRAW);
        s.el.style.strokeDashoffset = `${s.len * (1 - p)}`;
        // Con caps redondeados un trazo de largo 0 igual pinta un punto: se oculta hasta que arranca.
        s.el.style.visibility = p > 0 ? "visible" : "hidden";
      }
      const f = ease((phase - FILL_START) / FILL);
      outline.style.opacity = `${1 - f}`;
      fill.style.opacity = `${f}`;
      root.style.opacity = `${1 - ease((phase - FADE_START) / (CYCLE - FADE_START))}`;
    };

    if (reduced) {
      // Sin movimiento: título relleno y estático.
      outline.style.opacity = "0";
      fill.style.opacity = "1";
      root.style.opacity = "1";
      api.current = null;
      return;
    }

    let clock = 0;
    let last: number | null = null;
    let raf = 0;
    let onScreen = true;

    const frame = (now: number) => {
      if (last !== null) clock += now - last;
      last = now;
      render(clock);
      raf = requestAnimationFrame(frame);
    };
    const update = () => {
      const run = !pausedRef.current && !document.hidden && onScreen;
      if (run && !raf) {
        last = null;
        raf = requestAnimationFrame(frame);
      } else if (!run && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };
    const replay = () => {
      clock = 0;
      render(0);
    };

    render(0);
    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      update();
    });
    io.observe(svg);
    document.addEventListener("visibilitychange", update);
    api.current = { update, replay };
    update();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener("visibilitychange", update);
      api.current = null;
    };
  }, [reduced, resetKey]);

  const setPausedBoth = useCallback((v: boolean) => {
    pausedRef.current = v;
    setPaused(v);
    api.current?.update();
  }, []);

  return {
    svgRef,
    reduced,
    paused,
    toggle: () => setPausedBoth(!pausedRef.current),
    replay: () => {
      api.current?.replay();
      setPausedBoth(false);
    },
  };
}
