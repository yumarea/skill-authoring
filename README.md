# Skill Authoring

Give Skill Authoring an existing `SKILL.md` or a repeatable task with examples from your repository. It helps you draft a short entry point, move detailed instructions into references and test when the skill should run. The result includes a checklist for verifying the output. AICG is optional.

## Try it

> Use skill-authoring to split our HTTP validation skill. Keep the shared rules in SKILL.md, load upload checks only for file endpoints and give me one request that should skip the skill.

> 使用 skill-authoring 帮我拆分一个过长的 Skill，保留小入口并按分支按需加载。

Choose the [implementation template](assets/implementation-skill-template.md) for coding rules or the [workflow template](assets/workflow-skill-template.md) for a repeatable process. Test a matching request, an unrelated request and a real task before relying on the new skill.

## Install with npm

From the project root, use Bash or zsh to install the package and copy it from `node_modules` into the skill directory your client reads. This example uses `.agents/skills` and stops before copying if the skill folder already exists.

```sh
npm install --save-dev skill-authoring &&
mkdir -p .agents/skills &&
mkdir .agents/skills/skill-authoring &&
cp -R node_modules/skill-authoring/. .agents/skills/skill-authoring/ &&
grep -Fx 'name: skill-authoring' .agents/skills/skill-authoring/SKILL.md
```

The last command prints `name: skill-authoring` when the entry file is in place. Open a new session in this project and check that your client lists `skill-authoring` before trying a prompt.

## Install with Git instead

For personal use in Codex, clone the repository into your user skills directory.

```sh
git clone https://github.com/yumarea/skill-authoring.git ~/.codex/skills/skill-authoring
```

## When to split a skill

If two requests need different instructions, keep their shared decisions in `SKILL.md` and load each procedure only when it applies. Keep one-off notes and unconfirmed preferences out of the reusable skill.

The standalone [workflow](references/workflow.md) and [templates](assets/skill-audit-checklist.json) require no CLI. Inside an AICG-managed project, use the [optional AICG integration](references/aicg.md).
