# Skill Authoring

Author, split, and quality-audit composable Agent Skills with explicit triggers, non-triggers, bounded context loading, and observable verification. It works standalone in any repository; AICG is optional.

## Quick start

Install the Skill for your client, then ask your assistant:

> Use skill-authoring to create a new repository Skill for our HTTP validation boundary and audit it against the quality checklist.

> 使用 skill-authoring 帮我拆分一个过长的 Skill，保留小入口并按分支按需加载。

## Install

Clone into a client Skill root, for example `~/.codex/skills/skill-authoring` or `.agents/skills/skill-authoring`:

```sh
git clone https://github.com/yumarea/skill-authoring.git ~/.codex/skills/skill-authoring
```

Or install via npm and copy into your repository's Skill directory:

```sh
npm install --save-dev skill-authoring
mkdir -p .agents/skills
cp -R node_modules/skill-authoring .agents/skills/skill-authoring
```

## When it runs

- Creating, updating, splitting, or reviewing an Agent Skill (`SKILL.md`).
- A Skill is overly broad, prose-only, missing non-triggers, or failing to load reliably.
- Not for one-off task notes or unverified preferences.

The standalone [workflow](references/workflow.md) and [templates](assets/skill-audit-checklist.json) require no CLI. Inside an AICG-managed project, use the [optional AICG integration](references/aicg.md).
