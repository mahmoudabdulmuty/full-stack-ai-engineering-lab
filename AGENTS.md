# Workspace bootstrap

For every Full-Stack AI Engineering Lab chat in this workspace, read `START_HERE.md` once before acting and follow its lean bootstrap. Load the deeper tutor documents only when `START_HERE.md` routes the current task to them.

For all browser work in this workspace, use the Codex in-app browser and prefer the already-open relevant tab. Do not open or control system Edge or Chrome.

## Git workflow

- Before editing files or committing, start each new lab chat on its own `<type>/<module>/<task-description>` branch from `main`. Use a type such as `feat`, `fix`, `docs`, or `chore`, and use kebab-case for the module and task description. Examples: `docs/lab/git-workflow` and `feat/phase-1-automation/action-list`.
- Check the current branch, working tree, and checkout use first. If another chat is using the checkout or it contains uncommitted changes, use a separate worktree and preserve the existing checkout and changes.
- Keep commits focused and use Conventional Commits, such as `docs(lab): document the Git workflow`. Bring changes into `main` through a pull request and merge. Avoid direct pushes to `main` and rewrites of shared history.
