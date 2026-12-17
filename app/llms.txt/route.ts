import { contributions } from "@/data/contributions";
import { experienceData } from "@/data/experience";
import { projects } from "@/data/projects";
import { SITE_URL } from "@/app/robots";

export const dynamic = "force-static";

export function GET() {
  const experience = experienceData.map((role) =>
    `- ${role.title} at ${role.company} (${role.duration}): ${role.description.join(" ")}`
  );
  const projectLinks = projects.map((project) =>
    `- [${project.title}](${SITE_URL}/projects/${project.slug}): ${project.tagline} ${project.summary} Stack: ${project.stack.join(", ")}. Source: ${project.repo}${project.live ? `. Live: ${project.live}` : ""}${project.docs ? `. Documentation: ${project.docs}` : ""}`
  );
  const content = [
    "# Somil Gupta",
    "",
    "> Somil Gupta is a software developer in India building backend systems, developer tools, and product interfaces.",
    "",
    "Technologies include TypeScript, NestJS, Next.js, PostgreSQL, Docker, C++, Rust, and Python.",
    "",
    "## Portfolio",
    `- [Home](${SITE_URL}/): Introduction and selected work.`,
    `- [Desktop experience](${SITE_URL}/os): Interactive macOS-themed portfolio.`,
    `- [Projects](${SITE_URL}/projects): Complete project collection.`,
    `- [Experience](${SITE_URL}/experience): Work and leadership experience.`,
    `- [Achievements](${SITE_URL}/achievements): Achievements and hackathons.`,
    `- [Resume](${SITE_URL}/resume.pdf): Resume in PDF format.`,
    "",
    "## Experience",
    ...experience,
    "",
    "## Projects",
    ...projectLinks,
    "",
    "## Open source contributions",
    ...contributions.map((pr) => `- [${pr.project} #${pr.number}](${pr.url}): ${pr.summary} Status: ${pr.status} (verified 2026-12-17).`),
    "",
    "## Contact and profiles",
    "- [Email](mailto:gsomil93@gmail.com): Contact Somil.",
    "- [GitHub](https://github.com/Somilg11): Source code and projects.",
    "- [LinkedIn](https://www.linkedin.com/in/somil-1101s/): Professional profile.",
    "- [X](https://x.com/somil_1101): Social profile.",
    "",
  ].join("\n");

  return new Response(content, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
