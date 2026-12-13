// Counts shown in site copy. Every number is computed from repo content at build time,
// so copy never carries a hard-coded count (playbook SEO-10).
import { SECTIONS, getSectionTopics } from "./markdown";
import { TEMPLATES } from "./templates";
import { getAllProjects, getUserProjects } from "./launchweek-data";
import { STAGES } from "./launchweek-types";

export const SITE_URL = "https://www.launchweek.ai";

export const CLUSTER = {
  vibereference: { name: "VibeReference", url: "https://www.vibereference.com", job: "Choose the workflow and tools" },
  vibeweek: { name: "VibeWeek", url: "https://www.vibeweek.ai", job: "Build your product in 5 days" },
  launchweek: { name: "LaunchWeek", url: SITE_URL, job: "Launch it and keep it running" },
} as const;

export function getGuideCount(): number {
  return SECTIONS.reduce((total, s) => total + getSectionTopics(s.slug).length, 0);
}

export function getTemplateCount(): number {
  return TEMPLATES.length;
}

export function getDayCount(): number {
  return SECTIONS.length;
}

export function getStageCount(): number {
  return Object.keys(STAGES).length;
}

/** Projects and launched (stage 9) projects for one seeded user. */
export function getUserCounts(slug: string): { projects: number; launched: number } {
  const projects = getUserProjects(slug);
  return { projects: projects.length, launched: projects.filter((p) => p.stage === 9).length };
}

export function getAllProjectCount(): number {
  return getAllProjects().length;
}
