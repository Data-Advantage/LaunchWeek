import { execFileSync } from "node:child_process";

const cache = new Map<string, string | undefined>();

/**
 * Last commit date (ISO 8601) of a repo file, read from git at build time.
 * Returns undefined when git or the history isn't available (for example a
 * shallow clone), so callers simply leave the date out rather than guess.
 */
export function getLastModified(repoPath: string): string | undefined {
  if (cache.has(repoPath)) return cache.get(repoPath);
  let value: string | undefined;
  try {
    const out = execFileSync("git", ["log", "-1", "--format=%cI", "--", repoPath], {
      cwd: process.cwd(),
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
      timeout: 5000,
    }).trim();
    value = out || undefined;
  } catch {
    value = undefined;
  }
  cache.set(repoPath, value);
  return value;
}
