import snapshot from "@/data/github-activity.json";

export type ContributionDay = {
  date: string;
  count: number;
  level: number;
  repositories?: string[];
};

export type GithubActivityData = {
  updatedAt: string;
  contributions: ContributionDay[];
};

/** Keep the page useful when the public activity service cannot be reached. */
export async function getGithubActivity(): Promise<GithubActivityData> {
  try {
    const response = await fetch("https://github-contributions-api.jogruber.de/v4/Somilg11?y=last", {
      next: { revalidate: 21600 },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return snapshot;
    const data: unknown = await response.json();
    if (!data || typeof data !== "object" || !("contributions" in data) || !Array.isArray(data.contributions)) return snapshot;
    const days = data.contributions;
    if (!days.length || days.some((day) =>
      !day || typeof day.date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(day.date) ||
      !Number.isSafeInteger(day.count) || day.count < 0 || !Number.isInteger(day.level) || day.level < 0 || day.level > 4
    )) return snapshot;
    const launches = new Map(snapshot.contributions.map((day) => [day.date, day.repositories]));
    const contributions: ContributionDay[] = days.map((day) => ({ ...day, repositories: launches.get(day.date) }));
    return { updatedAt: contributions[contributions.length - 1].date, contributions };
  } catch {
    return snapshot;
  }
}
