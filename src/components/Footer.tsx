import { personalInfo, hero } from "@/lib/data";
import { formatCoord } from "@/lib/geo";

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-border px-6 py-12 sm:py-20">
      <div className="max-w-6xl mx-auto">
        <p className="font-mono text-xs uppercase tracking-widest text-accent-secondary mb-4">
          Let&apos;s talk
        </p>
        <p className="text-2xl sm:text-3xl font-medium tracking-tight text-foreground max-w-xl mb-8">
          Let&apos;s build something useful.
        </p>

        <div className="flex flex-wrap gap-x-8 gap-y-3 mb-16">
          <a
            href={`mailto:${personalInfo.email}`}
            className="inline-flex min-h-11 items-center text-sm font-medium text-foreground hover:text-accent transition-colors"
          >
            Email ↗
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center text-sm font-medium text-foreground hover:text-accent transition-colors"
          >
            LinkedIn ↗
          </a>
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center text-sm font-medium text-foreground hover:text-accent transition-colors"
          >
            GitHub ↗
          </a>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center text-sm font-medium text-foreground hover:text-accent transition-colors"
          >
            Résumé ↗
          </a>
        </div>

        <p className="font-mono text-xs text-muted mb-2">
          Prefer a terminal? <code className="text-foreground">curl www.namantyagi.dev</code>
        </p>
        <p className="font-mono text-xs text-muted mb-12">
          {hero.globeCities[0].label} —{" "}
          {formatCoord(hero.globeCities[0].lat, hero.globeCities[0].lng)}
        </p>

        <p className="border-t border-border pt-8 text-xs text-muted">© {new Date().getFullYear()} {personalInfo.name}</p>
      </div>
    </footer>
  );
}
