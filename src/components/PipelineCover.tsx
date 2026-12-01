"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import type { FeaturedProject } from "@/lib/data";
import { COVERS } from "@/lib/illustration-tokens";

const STEP_MS = 520;

// Only totals were measured, so a timing appears where its measurement ends
// and stages never get invented per-step numbers.
const TRACE_TIMINGS: Partial<Record<FeaturedProject["slug"], Record<number, number>>> = {
  ragbase: { 3: 0, 5: 1 },
};

export default function PipelineCover({ project }: { project: FeaturedProject }) {
  const { on, onMuted, accent } = COVERS[project.slug];
  const last = project.pipeline.length - 1;
  const timings = TRACE_TIMINGS[project.slug];
  const reducedMotion = useReducedMotion();
  const [step, setStep] = useState(-1);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const stop = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = null;
  };
  useEffect(() => stop, []);

  const runTrace = () => {
    stop();
    if (reducedMotion) {
      setStep(last);
      return;
    }
    setStep(0);
    timerRef.current = setInterval(() => {
      setStep((current) => {
        if (current >= last) {
          stop();
          return current;
        }
        return current + 1;
      });
    }, STEP_MS);
  };

  const tracing = step >= 0;

  return (
    <div className="w-full max-w-xs mx-auto">
      <ol aria-label={`${project.title} pipeline`} className="flex flex-col items-stretch">
        {project.pipeline.map((stage, i) => {
          const isLast = i === last;
          const lit = tracing ? i <= step : isLast;
          const timing = timings?.[i];
          const measured = timing !== undefined && tracing && step >= i ? project.metrics[timing] : null;
          return (
            <li key={stage} className="flex flex-col items-center">
              <span
                className="w-full rounded-md border px-3 py-1.5 text-center font-mono text-xs transition-colors duration-200"
                style={{
                  color: lit ? accent : on,
                  borderColor: lit ? accent : `${onMuted}66`,
                  background: lit ? `${accent}1F` : "transparent",
                }}
              >
                {stage}
                {measured && <span className="block text-[11px] font-semibold">{measured.value}</span>}
              </span>
              {!isLast && <span aria-hidden="true" className="block w-px h-3" style={{ background: onMuted }} />}
            </li>
          );
        })}
      </ol>

      {timings && (
        <div className="mt-3 text-center">
          <button
            type="button"
            onClick={runTrace}
            className="rounded-full border px-3 py-1 font-mono text-[11px] transition-colors"
            style={{ color: on, borderColor: `${onMuted}99` }}
          >
            {tracing ? "Trace again" : "Trace a query"}
          </button>
          {tracing && step === last && (
            <p className="mt-2 font-mono text-[11px] leading-snug" style={{ color: onMuted }}>
              Replay of the pipeline. Timings are medians from a local benchmark on one machine.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
