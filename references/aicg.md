# Optional AICG Integration

Use this guide when authoring Skills inside an AICG-governed repository. Outside AICG, ignore this file and follow [the standalone workflow](workflow.md).

## Canonical location and compilation

- Author project-specific implementation guides under `docs/development/skills/*.md` and compile complete bodies into `docs/ai/skills/development/<id>/SKILL.md` instead of linking whole design docs or creating symlinks.
- Discover client projection directories from AICG's `agent-registry.json` rather than hardcoding client folders.

## Machine checks

- Audit structural Skill contracts (`implementation` and `workflow` profiles) and negative probes:
  - `npm run validate:skill` (inside the AICG package)
  - `aicg check . --json` (in a governed repository, inspecting `errors` and `warnings` because report-only runs exit `0` unless `--enforce` is passed)
- Re-project managed client adapters after updating canonical Skills:
  - `aicg sync . --dry-run` to preview, then `aicg sync .` (zero-delete by default).

## Boundaries

- `aicg check` and `skill-quality` audit structure and drift; they do not establish that real AI clients discover or obey the Skill in live execution.
- Promoting a project Skill candidate requires explicit owner approval (`--approve <planHash>`), never automatic adoption.
