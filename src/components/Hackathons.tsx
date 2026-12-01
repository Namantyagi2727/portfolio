import { ArrowUpRight } from "lucide-react";
import { hackathons } from "@/lib/data";
import SectionLabel from "./SectionLabel";

export default function Hackathons() {
  return (
    <div id="hackathons" className="mb-14 scroll-mt-24">
      <SectionLabel label="Hackathons" meta="November 2026 · three builds" />
      <div className="mt-2 grid gap-4 md:grid-cols-3">
        {hackathons.map((hack) => (
          <article key={hack.name} className="relative flex flex-col rounded-lg border border-border bg-surface p-5">
            {hack.result && (
              <span className="absolute right-4 top-4 -rotate-6 rounded-[3px] border-2 border-accent-secondary px-1.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-accent-secondary">
                1st place
              </span>
            )}
            <p className="mb-1 pr-20 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
              {hack.date} · {hack.place}
            </p>
            <h3 className="text-xl font-medium tracking-tight text-foreground">{hack.name}</h3>
            <p className="mt-1 text-xs text-muted">{hack.event}</p>
            {hack.result && <p className="mt-2 text-sm font-medium text-accent-secondary">{hack.result}</p>}
            <p className="mt-3 text-sm leading-relaxed text-foreground">{hack.summary}</p>
            <p className="mt-3 text-xs leading-relaxed text-muted">{hack.evidence}</p>
            <p className="mt-3 text-xs leading-relaxed text-muted">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent-secondary">My part </span>
              {hack.myPart}
            </p>
            <p className="mt-3 font-mono text-[11px] text-muted">{hack.stack.join(" · ")}</p>
            <div className="mt-auto flex flex-wrap gap-x-4 gap-y-1 pt-4">
              {hack.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-medium text-accent transition-colors hover:text-foreground"
                >
                  {link.label}
                  <ArrowUpRight size={13} />
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
