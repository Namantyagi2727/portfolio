import { ArrowUpRight } from "lucide-react";
import type { FeaturedProject } from "@/lib/data";
import { COVERS } from "@/lib/illustration-tokens";
import PipelineCover from "./PipelineCover";
import SectionLabel from "./SectionLabel";
import ProjectMetric from "./ProjectMetric";

// Same anatomy as PrismPreview (cover, label, title, summary, ≤2 metrics,
// links) for featured projects whose depth lives in their GitHub README
// rather than an on-site case study.
export default function ProjectPreview({ project }: { project: FeaturedProject }) {
  const meta = [project.date, project.context].filter(Boolean).join(" · ");

  return (
    <article id={`project-${project.slug}`} className="flex flex-col scroll-mt-24">
      <div
        className="rounded-lg overflow-hidden mb-5 p-6 sm:p-8 flex items-center"
        style={{ background: COVERS[project.slug].surface }}
      >
        <PipelineCover project={project} />
      </div>

      <SectionLabel label={project.category} meta={meta} />

      <h3 className="text-2xl sm:text-3xl font-medium tracking-tight text-foreground mb-3">
        {project.title}
      </h3>

      <p className="text-base text-muted leading-relaxed mb-5 max-w-lg">{project.summary}</p>

      {project.metrics.length > 0 && (
        <div className="grid grid-cols-2 gap-x-6 gap-y-4 mb-5 max-w-sm">
          {project.metrics.slice(0, 2).map((m) => (
            <ProjectMetric key={m.label} value={m.value} label={m.label} />
          ))}
        </div>
      )}

      <p className="font-mono text-xs text-muted leading-relaxed mb-6 max-w-lg">{project.stack.join(" · ")}</p>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-auto">
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-foreground transition-colors"
        >
          GitHub
          <ArrowUpRight size={14} />
        </a>
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-foreground transition-colors"
          >
            Live demo
            <ArrowUpRight size={14} />
          </a>
        )}
      </div>
    </article>
  );
}
