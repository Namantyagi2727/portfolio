import { offDutyStamps } from "@/lib/data";

const TILTS = ["-rotate-6", "rotate-3", "-rotate-2", "rotate-6"];

export default function PassportStamps() {
  return (
    <div className="rounded-lg border border-border bg-surface p-5 sm:p-6">
      <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">Passport · Off duty</p>
      <ul className="grid grid-cols-2 gap-4">
        {offDutyStamps.map((stamp, i) => (
          <li
            key={stamp}
            className={`flex aspect-[4/3] items-center justify-center rounded-md border-2 p-2 text-center font-mono text-xs font-semibold uppercase tracking-wide opacity-90 ${
              TILTS[(i + 1) % TILTS.length]
            } ${i % 2 ? "border-accent-secondary text-accent-secondary" : "border-accent text-accent"}`}
          >
            {stamp}
          </li>
        ))}
      </ul>
    </div>
  );
}
