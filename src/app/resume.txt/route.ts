import {
  caseStudies,
  education,
  experiences,
  featuredProjects,
  hackathons,
  personalInfo,
  publications,
} from "@/lib/data";

export const dynamic = "force-static";

const WIDTH = 72;

function wrap(text: string, indent = ""): string {
  const lines: string[] = [];
  let line = indent;
  for (const word of text.split(/\s+/)) {
    if (line.length + word.length + 1 > WIDTH && line.trim()) {
      lines.push(line.trimEnd());
      line = indent;
    }
    line += `${word} `;
  }
  lines.push(line.trimEnd());
  return lines.join("\n");
}

const row = (text: string) => `| ${text.padEnd(WIDTH - 4)} |`;
const edge = `+${"-".repeat(WIDTH - 2)}+`;
const heading = (text: string) => `\n${text.toUpperCase()}\n${"-".repeat(text.length)}`;

function buildResume(): string {
  const prism = caseStudies.find((c) => c.slug === "prism")!;
  const sites = [
    edge,
    row("BOARDING PASS".padEnd(WIDTH - 4 - "namantyagi.dev".length) + "namantyagi.dev"),
    row(""),
    row(personalInfo.name),
    row("DEL ------------------------------------------------> NYC"),
    row(""),
    row("Software Engineer · Applied AI, LLM systems, CV & cloud"),
    edge,
    "",
    wrap(personalInfo.shortBio),
    heading("Links"),
    `Site      https://www.namantyagi.dev`,
    `GitHub    ${personalInfo.github}`,
    `LinkedIn  ${personalInfo.linkedin}`,
    `Email     ${personalInfo.email}`,
    `Resume    https://www.namantyagi.dev/resume.pdf`,
    heading("Experience"),
    ...experiences.map((e) => `${e.title}\n  ${e.company} · ${e.period}\n${wrap(e.description[0], "  ")}\n`),
    heading("Projects").trimStart(),
    `${prism.title}\n${wrap(prism.description.split(/(?<=[.])\s/)[0], "  ")}\n`,
    ...featuredProjects.map((p) => `${p.title}\n${wrap(p.summary.split(/(?<=[.:])\s/)[0], "  ")}\n`),
    heading("Hackathons").trimStart(),
    ...hackathons.map((h) => `${h.name}${h.result ? ` · ${h.result}` : ""}\n  ${wrap(h.event, "  ").trimStart()} · ${h.date}\n${wrap(h.summary, "  ")}\n`),
    heading("Research").trimStart(),
    ...publications.map((p) => `${wrap(p.title)}\n  ${wrap(p.publisher, "  ").trimStart()}\n`),
    heading("Education").trimStart(),
    ...education.map((e) => `${e.degree}\n  ${e.school} · ${e.period}`),
    "",
  ];
  return sites.join("\n");
}

export function GET() {
  return new Response(buildResume(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
