// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

const [githubOwner, repositoryName] =
  process.env.GITHUB_REPOSITORY?.split('/') ?? [];
const isGitHubUserSite =
  githubOwner &&
  repositoryName?.toLowerCase() === `${githubOwner.toLowerCase()}.github.io`;
const base = repositoryName && !isGitHubUserSite ? `/${repositoryName}` : "/";
const site = githubOwner ? `https://${githubOwner}.github.io` : undefined;

// https://astro.build/config
export default defineConfig({
  site,
  base,
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
  prefetch: true,
});
