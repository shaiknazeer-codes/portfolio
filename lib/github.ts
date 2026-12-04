import { GITHUB_FALLBACK_REPOS, SITE_CONFIG, type FallbackRepo } from "@/data/content";

export interface GitHubRepoData {
  name: string;
  description: string;
  language: string;
  stargazers_count: number;
  html_url: string;
  updated_at: string;
  isLive: boolean;
}

interface RawGitHubRepo {
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  html_url: string;
  updated_at: string;
  fork: boolean;
}

export async function fetchGitHubRepos(): Promise<{
  repos: GitHubRepoData[];
  fromApi: boolean;
}> {
  const username = SITE_CONFIG.githubUsername;

  try {
    const res = await fetch(
      `https://api.github.com/users/${username}/repos?sort=updated&per_page=6&type=owner`,
      {
        headers: {
          Accept: "application/vnd.github+json",
        },
        next: { revalidate: 3600 },
      }
    );

    if (!res.ok) {
      return {
        repos: mapFallback(GITHUB_FALLBACK_REPOS),
        fromApi: false,
      };
    }

    const data: RawGitHubRepo[] = await res.json();
    const filtered = data
      .filter((repo) => !repo.fork)
      .slice(0, 6)
      .map((repo) => ({
        name: repo.name,
        description: repo.description || "Repository on GitHub.",
        language: repo.language || "Code",
        stargazers_count: repo.stargazers_count ?? 0,
        html_url: repo.html_url,
        updated_at: repo.updated_at,
        isLive: true,
      }));

    if (filtered.length === 0) {
      return {
        repos: mapFallback(GITHUB_FALLBACK_REPOS),
        fromApi: false,
      };
    }

    return {
      repos: filtered,
      fromApi: true,
    };
  } catch {
    return {
      repos: mapFallback(GITHUB_FALLBACK_REPOS),
      fromApi: false,
    };
  }
}

function mapFallback(items: FallbackRepo[]): GitHubRepoData[] {
  return items.map((item) => ({
    ...item,
    isLive: false,
  }));
}

export const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: "#3178C6",
  JavaScript: "#F1E05A",
  Python: "#3572A5",
  HTML: "#E34C26",
  CSS: "#563D7C",
  Code: "#C4713B",
};
