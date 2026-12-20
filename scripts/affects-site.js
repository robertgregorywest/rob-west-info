/**
 * Decides whether a range of commits can change the built site, so CI and
 * Netlify can skip work for changes that can't (agent skills, docs, editor
 * settings). CI and Netlify both use it, so they agree: the `check` job only
 * waits for a deploy preview that Netlify actually builds.
 *
 * Paths not listed below count as site changes, so a new file is built and
 * tested until someone adds it here.
 *
 * Usage:
 *   node scripts/affects-site.js <from> [<to>]
 *     Compares the merge base of <from> and <to> (default HEAD) with <to>.
 *     Prints `site=true` or `site=false`, and appends it to $GITHUB_OUTPUT
 *     when that is set. Exits 0 either way.
 *   node scripts/affects-site.js --netlify
 *     Netlify's `ignore` command (netlify.toml): exits 0 to skip the build,
 *     1 to build. Netlify never skips a build-hook build (Kontent publishes),
 *     whatever this returns.
 *
 * Any error (a missing commit, no git history) counts as a site change.
 * Runs on Netlify's own Node for `ignore` (18), so: no dependencies.
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';

// Paths that never reach the site or its build. A trailing / means a folder.
const noSiteImpact = [
  '.agents/',
  '.claude/',
  '.codex/',
  '.vscode/',
  'docs/',
  '.mcp.json',
  'AGENTS.md',
  'CLAUDE.md',
  'LICENSE',
  'README.md',
];

const git = (...args) =>
  execFileSync('git', args, { encoding: 'utf8', stdio: 'pipe' }).trim();

const affectsSite = (files) =>
  files.some(
    (file) =>
      !noSiteImpact.some((path) =>
        path.endsWith('/') ? file.startsWith(path) : file === path
      )
  );

const changedFiles = (from, to) => {
  const base = git('merge-base', from, to);
  return git('diff', '--name-only', base, to).split('\n').filter(Boolean);
};

// Deploy previews compare the pull request with main, as CI does. Production
// compares with the last commit Netlify built.
const netlify = () => {
  const { CONTEXT, COMMIT_REF, CACHED_COMMIT_REF } = process.env;
  let from = CACHED_COMMIT_REF;
  if (CONTEXT === 'deploy-preview') {
    git('fetch', '--quiet', '--no-tags', 'origin', 'main');
    from = 'FETCH_HEAD';
  }
  if (!from || !COMMIT_REF || from === COMMIT_REF) return true;
  const files = changedFiles(from, COMMIT_REF);
  console.log(`Changed files:\n${files.join('\n') || '(none)'}`);
  return affectsSite(files);
};

const [from, to = 'HEAD'] = process.argv.slice(2);

if (from === '--netlify') {
  let build = true;
  try {
    build = netlify();
  } catch (error) {
    console.log(`Building: couldn't compare commits (${error.message})`);
  }
  console.log(build ? 'Site files changed: building.' : 'No site changes.');
  process.exit(build ? 1 : 0);
}

if (!from) {
  console.error('Usage: node scripts/affects-site.js <from> [<to>]');
  process.exit(2);
}

let site = true;
try {
  site = affectsSite(changedFiles(from, to));
} catch (error) {
  console.error(`Counting as a site change: ${error.message}`);
}
console.log(`site=${site}`);
if (process.env.GITHUB_OUTPUT) {
  fs.appendFileSync(process.env.GITHUB_OUTPUT, `site=${site}\n`);
}
