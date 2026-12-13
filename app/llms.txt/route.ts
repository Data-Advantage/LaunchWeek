// /llms.txt for answer engines (playbook SEO-08). Built at build time so every
// count and URL comes from the repo content, never hard-coded.
import { SECTIONS, getSectionTopics } from "@/lib/markdown";
import { TEMPLATES } from "@/lib/templates";
import { CLUSTER, SITE_URL, getGuideCount, getUserCounts } from "@/lib/site-stats";

export const dynamic = "force-static";

export function GET() {
  const guideCount = getGuideCount();
  const da = getUserCounts("dataadvantage");

  const lines: string[] = [
    "# LaunchWeek",
    "",
    `> LaunchWeek is a free ${SECTIONS.length}-day go-to-market playbook for founders who have built a product and now need customers. It has ${guideCount} guides and ${TEMPLATES.length} agent templates that keep marketing running after launch day. Made by Data Advantage LLC.`,
    "",
    `${CLUSTER.vibereference.name} helps you choose the workflow and tools. ${CLUSTER.vibeweek.name} helps you build your product in 5 days. ${CLUSTER.launchweek.name} helps you launch it and keep it running.`,
    "",
    "## Main pages",
    "",
    `- [Home](${SITE_URL}/): the 5-day playbook and where to start`,
    ...SECTIONS.map((s) => `- [${s.label}](${SITE_URL}/${s.slug}): ${getSectionTopics(s.slug).length} guides`),
    `- [Agent templates](${SITE_URL}/templates): ${TEMPLATES.map((t) => `${t.slug.toUpperCase()}.md`).join(", ")}`,
    `- [Framework](${SITE_URL}/framework): the stage-by-stage pipeline from idea to launched product`,
    `- [Pipeline](${SITE_URL}/pipeline): public board of projects by stage`,
    `- [Data Advantage pipeline](${SITE_URL}/u/dataadvantage): ${da.projects} Data Advantage products, ${da.launched} at the launch stage`,
    `- [Gallery](${SITE_URL}/gallery): products at the launch stage`,
    `- [Privacy policy](${SITE_URL}/policy) and [Terms of use](${SITE_URL}/terms)`,
    "",
    "## Related sites",
    "",
    `- [${CLUSTER.vibereference.name}](${CLUSTER.vibereference.url}): ${CLUSTER.vibereference.job}`,
    `- [${CLUSTER.vibeweek.name}](${CLUSTER.vibeweek.url}): ${CLUSTER.vibeweek.job}`,
    "- [Data Advantage](https://www.buildadataadvantage.com): the company behind LaunchWeek",
    "",
  ];

  for (const s of SECTIONS) {
    lines.push(`## ${s.label}`, "");
    for (const t of getSectionTopics(s.slug)) {
      lines.push(`- [${t.title}](${SITE_URL}/${s.slug}/${t.slug})`);
    }
    lines.push("");
  }

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
