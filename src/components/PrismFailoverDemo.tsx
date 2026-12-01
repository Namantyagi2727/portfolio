"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { caseStudies } from "@/lib/data";
import { COVERS } from "@/lib/illustration-tokens";

const { on, onMuted, line } = COVERS.prism;
const LIVE = "#8FB4DE";
const DOWN = "#E58A7B";

// Fallback order matches the measured scenario: fast-model traffic on local
// Ollama failing over to the other providers.
const PROVIDERS = [
  { name: "Ollama", y: 30 },
  { name: "OpenAI", y: 85 },
  { name: "Anthropic", y: 140 },
];

const PRISM_X = 220;
const PROVIDER_X = 300;
const MID_Y = 85;
const APP_END_X = 70;
const PRISM_START_X = 140;
const LEG_MS = 520;
const SPAWN_MS = 420;
const BREAKER_FAILURES = 3;
const DOT_COUNT = 14;

type Request = {
  stage: "toPrism" | "toProvider";
  t: number;
  provider: number;
};

function providerPoint(y: number, t: number) {
  const cx = (PRISM_X + PROVIDER_X) / 2;
  const u = 1 - t;
  return {
    x: u * u * PRISM_X + 2 * u * t * cx + t * t * PROVIDER_X,
    y: u * u * MID_Y + 2 * u * t * y + t * t * y,
  };
}

const measured = caseStudies.find((c) => c.slug === "prism")?.metrics?.find((m) => m.value === "0.00%");

export default function PrismFailoverDemo() {
  const reducedMotion = !!useReducedMotion();
  const [up, setUp] = useState(PROVIDERS.map(() => true));
  const [breakerOpen, setBreakerOpen] = useState(PROVIDERS.map(() => false));
  const [running, setRunning] = useState(false);
  const [counts, setCounts] = useState({ served: 0, rerouted: 0, failed: 0 });
  const [log, setLog] = useState("All providers healthy.");
  const rootRef = useRef<HTMLDivElement>(null);
  const dotRefs = useRef<(SVGCircleElement | null)[]>([]);
  const simRef = useRef({ up, breakerOpen: PROVIDERS.map(() => false), failures: PROVIDERS.map(() => 0) });
  simRef.current.up = up;

  const route = (sim: typeof simRef.current) => sim.breakerOpen.findIndex((open) => !open);

  const toggle = (index: number) => {
    const next = simRef.current.up.map((value, i) => (i === index ? !value : value));
    const name = PROVIDERS[index].name;
    setUp(next);
    simRef.current.up = next;
    if (next[index]) {
      simRef.current.breakerOpen[index] = false;
      simRef.current.failures[index] = 0;
      setBreakerOpen([...simRef.current.breakerOpen]);
      setLog(`${name} is back. Circuit closed, traffic returns to it.`);
    } else if (reducedMotion) {
      simRef.current.breakerOpen[index] = true;
      setBreakerOpen([...simRef.current.breakerOpen]);
      const target = route(simRef.current);
      setLog(target < 0 ? "All providers down. Requests fail." : `${name} is down. Routing to ${PROVIDERS[target].name}.`);
    } else {
      setRunning(true);
      setLog(`${name} killed. Waiting for the circuit breaker to notice.`);
    }
  };

  useEffect(() => {
    if (!running || reducedMotion) return;
    const requests: Request[] = [];
    let frame = 0;
    let last = performance.now();
    let sinceSpawn = SPAWN_MS;
    let visible = true;
    const sim = simRef.current;

    const failOver = (index: number) => {
      sim.failures[index]++;
      if (!sim.breakerOpen[index] && sim.failures[index] >= BREAKER_FAILURES) {
        sim.breakerOpen[index] = true;
        setBreakerOpen([...sim.breakerOpen]);
        const target = route(sim);
        setLog(
          target < 0
            ? "Every circuit is open. Requests now fail."
            : `Circuit open on ${PROVIDERS[index].name}. Failing over to ${PROVIDERS[target].name}.`,
        );
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(250, now - last);
      last = now;
      sinceSpawn += dt;
      if (sinceSpawn >= SPAWN_MS && requests.length < DOT_COUNT) {
        sinceSpawn = 0;
        requests.push({ stage: "toPrism", t: 0, provider: 0 });
      }

      for (let i = requests.length - 1; i >= 0; i--) {
        const request = requests[i];
        request.t += dt / LEG_MS;
        if (request.t < 1) continue;
        request.t = 0;
        if (request.stage === "toPrism") {
          const target = route(sim);
          if (target < 0) {
            requests.splice(i, 1);
            setCounts((c) => ({ ...c, failed: c.failed + 1 }));
            continue;
          }
          request.stage = "toProvider";
          request.provider = target;
        } else if (sim.up[request.provider]) {
          requests.splice(i, 1);
          setCounts((c) => ({ ...c, served: c.served + 1 }));
        } else {
          failOver(request.provider);
          const retry = sim.breakerOpen.findIndex((open, p) => !open && p !== request.provider && sim.up[p]);
          if (retry < 0) {
            requests.splice(i, 1);
            setCounts((c) => ({ ...c, failed: c.failed + 1 }));
          } else {
            request.provider = retry;
            setCounts((c) => ({ ...c, rerouted: c.rerouted + 1 }));
          }
        }
      }

      dotRefs.current.forEach((dot, i) => {
        if (!dot) return;
        const request = requests[i];
        if (!request) {
          dot.setAttribute("opacity", "0");
          return;
        }
        const point =
          request.stage === "toPrism"
            ? { x: lerpApp(request.t), y: MID_Y }
            : providerPoint(PROVIDERS[request.provider].y, request.t);
        dot.setAttribute("cx", String(point.x));
        dot.setAttribute("cy", String(point.y));
        dot.setAttribute("opacity", "1");
      });

      if (visible) frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(([entry]) => {
      const wasVisible = visible;
      visible = entry.isIntersecting;
      if (visible && !wasVisible) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    });
    if (rootRef.current) observer.observe(rootRef.current);
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [running, reducedMotion]);

  const activeProvider = breakerOpen.findIndex((open) => !open);

  return (
    <div ref={rootRef} className="w-full max-w-md mx-auto">
      <svg viewBox="0 0 400 170" className="w-full h-auto" role="img" aria-label="Requests flowing from an app through Prism to the first healthy provider">
        <line x1={APP_END_X} y1={MID_Y} x2={PRISM_START_X} y2={MID_Y} stroke={line} strokeWidth="1.5" />
        {PROVIDERS.map((provider, i) => {
          const cx = (PRISM_X + PROVIDER_X) / 2;
          return (
            <path
              key={provider.name}
              d={`M ${PRISM_X} ${MID_Y} Q ${cx} ${provider.y} ${PROVIDER_X} ${provider.y}`}
              fill="none"
              stroke={i === activeProvider ? LIVE : line}
              strokeWidth={i === activeProvider ? 1.8 : 1}
              strokeDasharray={breakerOpen[i] ? "3 4" : undefined}
            />
          );
        })}

        <rect x="10" y="65" width="60" height="40" rx="6" fill="none" stroke={onMuted} />
        <text x="40" y="89" textAnchor="middle" fill={on} fontSize="12" fontFamily="var(--font-geist-mono), monospace">App</text>
        <rect x={PRISM_START_X} y="60" width="80" height="50" rx="6" fill={`${LIVE}22`} stroke={LIVE} strokeWidth="1.5" />
        <text x="180" y="89" textAnchor="middle" fill={on} fontSize="13" fontWeight="600" fontFamily="var(--font-geist-mono), monospace">Prism</text>

        {PROVIDERS.map((provider, i) => (
          <g key={provider.name}>
            <rect
              x={PROVIDER_X}
              y={provider.y - 16}
              width="90"
              height="32"
              rx="6"
              fill="none"
              stroke={up[i] ? (i === activeProvider ? LIVE : onMuted) : DOWN}
              strokeDasharray={up[i] ? undefined : "3 3"}
            />
            <text
              x={PROVIDER_X + 45}
              y={provider.y + 4}
              textAnchor="middle"
              fill={up[i] ? on : DOWN}
              fontSize="11"
              fontFamily="var(--font-geist-mono), monospace"
            >
              {provider.name}
            </text>
          </g>
        ))}

        {Array.from({ length: DOT_COUNT }, (_, i) => (
          <circle
            key={i}
            ref={(el) => {
              dotRefs.current[i] = el;
            }}
            r="3"
            fill={LIVE}
            opacity="0"
          />
        ))}
      </svg>

      <div className="mt-3 flex flex-wrap items-center gap-2 font-mono text-[11px]">
        {!running && !reducedMotion && (
          <button
            type="button"
            onClick={() => setRunning(true)}
            className="rounded-full px-3 py-1 font-semibold"
            style={{ background: on, color: COVERS.prism.surface }}
          >
            Send traffic
          </button>
        )}
        {PROVIDERS.map((provider, i) => (
          <button
            key={provider.name}
            type="button"
            onClick={() => toggle(i)}
            aria-pressed={!up[i]}
            className="rounded-full border px-3 py-1 transition-colors"
            style={{ color: up[i] ? on : DOWN, borderColor: up[i] ? `${onMuted}99` : DOWN }}
          >
            {up[i] ? `Kill ${provider.name}` : `Revive ${provider.name}`}
          </button>
        ))}
      </div>

      <p aria-live="polite" className="mt-2 font-mono text-[11px] leading-snug" style={{ color: on }}>
        {log}
      </p>
      {running && (
        <p className="mt-1 font-mono text-[11px]" style={{ color: onMuted }}>
          {counts.served} served · {counts.rerouted} rerouted · {counts.failed} failed
        </p>
      )}
      <p className="mt-2 font-mono text-[11px] leading-snug" style={{ color: onMuted }}>
        Simulated in your browser.{measured ? ` Measured: ${measured.value} ${measured.label}.` : ""}
      </p>
    </div>
  );
}

function lerpApp(t: number) {
  return APP_END_X + (PRISM_START_X - APP_END_X) * t;
}
