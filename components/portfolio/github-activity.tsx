import { getGithubActivity } from "@/lib/github";
import { GithubMap } from "./github-map";

export async function GithubActivity() {
  const activity = await getGithubActivity();
  return <GithubMap activity={activity} />;
}
