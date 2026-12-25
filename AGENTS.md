# AGENTS.md

Guidance for coding agents (and humans) that work on webtux. Humans and
agents follow the same rules: read [CONTRIBUTING.md](CONTRIBUTING.md) before
you change something and follow it, in particular:

- [Sign off Your Work](CONTRIBUTING.md#sign-off-your-work)
- [Pull Request Conventions](CONTRIBUTING.md#pull-request-conventions)
- [AI Guidance](CONTRIBUTING.md#ai-guidance)

## Agent-specific notes

- Sign off as the maintainer, not as the agent: set `user.name` and
  `user.email` of Git before the first commit, sandboxes often default to
  another name.
- Do not add yourself as a co-author or add any assisted-by, co-developed-by
  or similar trailer to commits, and do not name the agent in commit
  messages.
- Disclose AI use in the PR description, as
  [AI Guidance](CONTRIBUTING.md#ai-guidance) asks.
- Keep commit messages short: the motivation and the measured numbers, not
  a list of code-level details.
- Ask before a force push.
