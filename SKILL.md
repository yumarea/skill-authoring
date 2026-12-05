---
name: skill-authoring
description: >-
  Create, update, split, or audit composable Agent Skills with explicit trigger and non-trigger
  boundaries, bounded context loading, and observable completion criteria.
---

# Skill Authoring

Author one Skill per stable decision surface. Keep the entrypoint concise, load branch-specific procedures only on match, and bind guidance to repository evidence and verifiable shapes.

## When to use

- Creating, updating, splitting, or reviewing a repository Agent Skill (`SKILL.md`).
- Refactoring a monolithic or prose-only Skill that wastes startup context or lacks concrete guidance.

## When not to use

- Do not author a Skill for a one-off task, transient fix, or unconfirmed personal preference.
- Do not promote unverified guesses or copy project secrets and personal paths into reusable Skills.

## Core boundaries

- One stable decision surface per Skill; route between Skills rather than stuffing an entire stack into one file.
- Implementation Skills require neutral correct and incorrect code shapes; workflow Skills require executable steps with observable outputs and advance conditions.
- Cite stable targets (paths plus symbol names), never volatile line numbers or inline content digests.
- Passing structural checks does not prove agents trigger or follow the Skill in real sessions; run matching, non-matching, and realistic task checks separately.

## Workflow and templates

1. Read [the authoring workflow](references/workflow.md) before drafting or splitting a Skill.
2. Pick the matching template: [implementation Skill template](assets/implementation-skill-template.md) or [workflow Skill template](assets/workflow-skill-template.md).
3. Audit the draft against [the quality checklist](assets/skill-audit-checklist.json).
4. If the repository uses AICG, optionally apply [the AICG integration](references/aicg.md).
