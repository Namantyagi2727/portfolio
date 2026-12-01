import type { CaseStudy } from "@/lib/data";

const BARCODE =
  "repeating-linear-gradient(90deg, var(--foreground) 0 2px, transparent 2px 4px, var(--foreground) 4px 5px, transparent 5px 9px, var(--foreground) 9px 12px, transparent 12px 14px)";

export default function CaseStudyTicket({ study }: { study: CaseStudy }) {
  return (
    <div className="relative mb-6 flex max-w-2xl items-stretch rounded-[10px] bg-surface shadow-[0_1px_0_var(--border)]">
      <div className="min-w-0 flex-1 px-4 py-3">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted mb-1">Boarding pass · Case study</p>
        <p className="flex flex-wrap items-baseline gap-x-3 font-mono text-xs text-foreground">
          <span className="font-semibold text-accent-secondary">Case {study.caseNumber}</span>
          <span>{study.category}</span>
          <span className="text-muted">{study.year}</span>
        </p>
      </div>
      <div className="relative hidden w-28 flex-none items-center border-l-2 border-dotted border-border-strong px-3 sm:flex">
        <span aria-hidden="true" className="absolute -left-2 -top-[7px] h-3.5 w-3.5 rounded-full bg-background" />
        <span aria-hidden="true" className="absolute -left-2 -bottom-[7px] h-3.5 w-3.5 rounded-full bg-background" />
        <span aria-hidden="true" className="h-7 w-full opacity-75" style={{ backgroundImage: BARCODE }} />
      </div>
    </div>
  );
}
