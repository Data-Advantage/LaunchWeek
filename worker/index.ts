// Cloudflare Worker in front of the static Next.js export in ./out.
// - Sends launchweek.ai to www.launchweek.ai (the canonical host).
// - Serves the public JSON API under /api/v1 and the template customizer at /api/customize.
// - Everything else comes from static assets.
import {
  getAllProjects,
  getAllUsers,
  getFrameworkDoc,
  getLaunched,
  getPipelineSnapshot,
  getProject,
  getUser,
  getUserProjects,
} from "../lib/launchweek-data";
import type { Stage, Variant } from "../lib/launchweek-types";
import data from "../lib/generated/data.json";

interface Env {
  ASSETS: { fetch: (request: Request) => Promise<Response> };
  ANTHROPIC_API_KEY?: string;
}

const APEX = "launchweek.ai";
const CANONICAL = "www.launchweek.ai";

const SHORT_CACHE = "s-maxage=900, stale-while-revalidate=3600";
const LONG_CACHE = "s-maxage=3600, stale-while-revalidate=86400";

function json(body: unknown, init: { status?: number; cache?: string } = {}): Response {
  const headers: Record<string, string> = { "content-type": "application/json" };
  if (init.cache) headers["cache-control"] = init.cache;
  return new Response(JSON.stringify(body), { status: init.status ?? 200, headers });
}

function handleV1(path: string, url: URL): Response | null {
  const parts = path.split("/").filter(Boolean).map(decodeURIComponent);

  if (parts.length === 1 && parts[0] === "framework") return json(getFrameworkDoc(), { cache: LONG_CACHE });

  if (parts.length === 1 && parts[0] === "gallery") {
    const projects = getLaunched();
    return json({ projects, count: projects.length }, { cache: SHORT_CACHE });
  }

  if (parts.length === 1 && parts[0] === "pipeline") return json(getPipelineSnapshot(), { cache: SHORT_CACHE });

  if (parts[0] === "projects") {
    if (parts.length === 1) {
      const stage = url.searchParams.get("stage");
      const variant = url.searchParams.get("variant");
      const user = url.searchParams.get("user");
      let projects = getAllProjects();
      if (stage) projects = projects.filter((p) => String(p.stage) === stage);
      if (variant) projects = projects.filter((p) => p.variant === (variant as Variant));
      if (user) projects = projects.filter((p) => p.userSlug === user);
      return json(
        { projects, count: projects.length, filters: { stage: stage as Stage | null, variant, user } },
        { cache: SHORT_CACHE },
      );
    }
    if (parts.length === 3) {
      const project = getProject(parts[1], parts[2]);
      if (!project) return json({ error: "project_not_found" }, { status: 404 });
      return json({ project }, { cache: SHORT_CACHE });
    }
  }

  if (parts[0] === "users") {
    if (parts.length === 1) {
      const users = getAllUsers();
      return json({ users, count: users.length }, { cache: SHORT_CACHE });
    }
    const slug = parts[1];
    if (parts.length === 2 || (parts.length === 3 && parts[2] === "projects")) {
      const user = getUser(slug);
      if (!user) return json({ error: "user_not_found" }, { status: 404 });
      const projects = getUserProjects(slug);
      if (parts.length === 3) {
        return json({ userSlug: slug, projects, count: projects.length }, { cache: SHORT_CACHE });
      }
      const launched = projects.filter((p) => p.stage === 9).length;
      return json(
        { user, stats: { totalProjects: projects.length, launched, active: projects.length - launched } },
        { cache: SHORT_CACHE },
      );
    }
  }

  return null;
}

// In-memory rate limiter: 10 requests per IP per hour (per Worker isolate, as it was per
// serverless instance on Vercel).
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + 60 * 60 * 1000 });
    return true;
  }
  if (entry.count >= 10) return false;
  entry.count++;
  return true;
}

const SYSTEM_PROMPT = `You are an AI assistant that fills in markdown template files for SaaS companies.
Your job is to replace all [placeholder] values in the template with specific, actionable content based on the information provided.

Rules:
- Replace EVERY [placeholder] with real, specific content
- Match the template's tone and structure exactly
- Be specific and concrete — avoid vague generalities
- Keep all headers, formatting, tables, and structure intact
- If information wasn't provided for a placeholder, make a reasonable assumption consistent with the other details
- Return ONLY the filled-in markdown, no commentary or preamble`;

async function handleCustomize(request: Request, env: Env): Promise<Response> {
  if (request.method !== "POST") return json({ error: "Method not allowed." }, { status: 405 });

  const ip = request.headers.get("cf-connecting-ip") ?? "unknown";
  if (!checkRateLimit(ip)) {
    return json({ error: "Rate limit exceeded. Please try again in an hour." }, { status: 429 });
  }

  let body: { template: string; formData: Record<string, string>; companyContext?: string };
  try {
    body = await request.json();
  } catch {
    return json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const { template, formData, companyContext } = body ?? ({} as typeof body);
  const templates = data.templates as Record<string, string>;
  if (!template || !formData || !Object.prototype.hasOwnProperty.call(templates, template)) {
    return json({ error: "Missing or invalid template." }, { status: 400 });
  }

  const templateContent = templates[template];
  const formDataLines = Object.entries(formData)
    .filter(([, v]) => typeof v === "string" && v.trim())
    .map(([k, v]) => `**${k}:** ${v}`)
    .join("\n");

  const userMessage =
    template === "company"
      ? `Fill in this COMPANY.md template using the company information below.

## Company Information:
${formDataLines}

## Template to fill in:
${templateContent}`
      : `Fill in this ${template.toUpperCase()}.md template using the company context and template-specific information below.

## Company Context (from COMPANY.md):
${companyContext?.trim() || "No company context provided — make reasonable assumptions."}

## Template-Specific Information:
${formDataLines}

## Template to fill in:
${templateContent}`;

  if (!env.ANTHROPIC_API_KEY) {
    return json({ error: "AI service not configured. ANTHROPIC_API_KEY is missing." }, { status: 503 });
  }

  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": env.ANTHROPIC_API_KEY,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 4096,
      system: SYSTEM_PROMPT,
      messages: [{ role: "user", content: userMessage }],
    }),
  });

  if (!res.ok) {
    console.error("Anthropic API error", res.status, await res.text());
    return json({ error: "AI service error. Please try again." }, { status: 502 });
  }

  const message = (await res.json()) as { content?: { type: string; text?: string }[] };
  const content = message.content?.[0];
  if (!content || content.type !== "text") {
    return json({ error: "Unexpected response from AI." }, { status: 500 });
  }
  return json({ result: content.text });
}

const worker = {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.hostname === APEX) {
      url.hostname = CANONICAL;
      return Response.redirect(url.toString(), 308);
    }

    if (url.pathname === "/api/customize") return handleCustomize(request, env);

    if (url.pathname.startsWith("/api/v1/")) {
      if (request.method !== "GET" && request.method !== "HEAD") {
        return json({ error: "Method not allowed." }, { status: 405 });
      }
      const res = handleV1(url.pathname.slice("/api/v1".length), url);
      if (res) return res;
      return json({ error: "not_found" }, { status: 404 });
    }

    return env.ASSETS.fetch(request);
  },
};

export default worker;
