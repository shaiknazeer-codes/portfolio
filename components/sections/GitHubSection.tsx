import { ArrowUpRight, GitBranch, Star } from "lucide-react";
import { SITE_CONFIG } from "@/data/content";
import { fetchGitHubRepos, LANGUAGE_COLORS } from "@/lib/github";

export async function GitHubSection() {
  const { repos, fromApi } = await fetchGitHubRepos();

  return (
    <section
      id="github"
      className="border-t border-border-subtle py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
              Open Source &amp; Code
            </span>
            <h2 className="mt-3 font-serif text-[clamp(2rem,4.5vw,3.4rem)] leading-[1.05] tracking-[-0.03em] text-text-primary">
              GitHub Activity
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-text-muted">
              {fromApi ? "Live via GitHub API" : "Curated Repository Index"}
            </span>
            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-text-primary transition-colors duration-200 hover:text-accent"
            >
              <span>@{SITE_CONFIG.githubUsername}</span>
              <ArrowUpRight
                size={14}
                className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {repos.map((repo) => {
            const langColor =
              LANGUAGE_COLORS[repo.language] || LANGUAGE_COLORS.Code;
            const updatedDate = new Date(repo.updated_at).toLocaleDateString(
              "en-US",
              { month: "short", year: "numeric" }
            );

            return (
              <a
                key={repo.name}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-lg border border-border-subtle bg-bg-elevated p-6 transition-colors duration-200 hover:border-accent/50"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2.5">
                      <GitBranch size={15} className="text-accent" />
                      <h3 className="font-mono text-sm font-medium text-text-primary transition-colors duration-200 group-hover:text-accent">
                        {repo.name}
                      </h3>
                    </div>
                    <ArrowUpRight
                      size={15}
                      className="text-text-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    />
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                    {repo.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-border-subtle pt-4 font-mono text-[11px] text-text-muted">
                  <div className="flex items-center gap-4">
                    <span className="inline-flex items-center gap-1.5 text-text-secondary">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: langColor }}
                      />
                      {repo.language}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Star size={12} />
                      {repo.stargazers_count}
                    </span>
                  </div>
                  <span>Updated {updatedDate}</span>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
