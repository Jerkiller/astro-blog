---
name: update-npm
description: Update this project's npm dependencies to their latest versions, run security and site checks, then commit the changes on a new branch and open a PR to main.
---

# Update npm dependencies

Use this skill to update every dependency declared in `package.json`, validate the Astro site, and open a pull request against `main`.

## 1. Check prerequisites and create a branch

- Confirm this is the expected repository and inspect `package.json`, the lockfile, and available npm scripts.
- Confirm `git status --short` is empty before changing branches or files. If there are uncommitted changes, stop and ask the user to commit or stash them; never include pre-existing work in this update.
- Confirm the `origin` remote exists and `gh auth status` succeeds. If either check fails, explain the blocker and stop.
- Fetch `origin`, switch to `main`, and fast-forward it from `origin/main`. If that cannot be done without a merge or conflict, stop rather than resetting or overwriting local commits.
- Create a new branch from the updated `main`, named `chore/update-npm-YYYYMMDD`. If that name already exists, choose an unused suffix; do not reuse or overwrite an existing branch.

## 2. Update dependencies and audit

- Update all dependencies in `dependencies` and `devDependencies` to the latest published versions, including major versions. Use `npx --yes npm-check-updates --upgrade` to update the manifest, then run `npm install` to refresh `package-lock.json`.
- Respect the Node.js engine requirement in `package.json`. If the latest versions require a newer runtime than the project supports, do not silently change the engine requirement; explain the incompatibility and stop for guidance.
- Run `npm audit`. Apply available non-breaking remediation with `npm audit fix`, then rerun `npm install` if needed and run `npm audit` again.
- Never use `npm audit fix --force` or bypass peer-dependency checks. If a vulnerability needs a breaking change or cannot be fixed safely, document the affected package and recommended next step; do not claim the audit is clean.
- Resolve compatibility issues caused by the upgrades with the smallest necessary code/config changes. Do not make unrelated changes.

## 3. Validate build and served pages

- Run the repository's build script (`npm run build`).
- Start the local Cloudflare preview using the project's preview script (for this project: `npm run preview -- -- --host 127.0.0.1 --port 4321`, which runs `cf dev`). Confirm it starts successfully and use HTTP requests to verify successful responses for `/`, `/blog/`, `/chi-sono/`, and `/rss.xml`, plus any other important routes identified from the built output.
- Stop the preview process you started after checking the pages. Do not terminate unrelated processes.
- If the build, preview, or page checks fail, investigate and fix issues caused by the dependency updates. Do not create a PR with unresolved failures; report any confirmed pre-existing failure separately.

## 4. Review, commit, and open a PR

- Review `git diff` and `git status`. Ensure the changes are limited to dependency updates, their lockfile, and any directly necessary compatibility fixes. Do not stage unrelated or generated files.
- Stage all task-related changes and commit them on the new branch with a concise message such as `chore: update npm dependencies`.
- Push the branch to `origin` and create a PR with `gh pr create --base main`. Do not merge the PR.
- Include a concise summary of the dependency updates, build and served-page results, and audit findings in the PR description. Clearly list any vulnerabilities that remain.
- Report the branch name, commit, PR URL, checks run, and any remaining audit findings to the user.
