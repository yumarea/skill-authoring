---
name: example-workflow-skill
description: >-
  Run a bounded multi-step workflow with explicit prerequisites, observable outputs, and escalation stops.
---

# Example Workflow Skill

## When to use

- Executing the named engineering workflow when its prerequisites are present in the repository.

## When not to use

- Do not run when the request is read-only explanation or belongs to a different workflow owner.

## Required invariants

- Never fabricate missing inputs, test outputs, or owner approvals; record gaps explicitly.

## Decision flow

1. Inspect repository prerequisites and produce a bounded input summary before making changes; advance only when required inputs resolve.
2. Execute the workflow step against the confirmed scope and record an observable artifact; stop if a conflict or unverified dependency appears.
3. Run targeted verification and report changed files, actual results, and remaining gaps.

## Exceptions and escalation

- Stop and request owner confirmation whenever destructive changes, external side effects, or unresolved ambiguities are required.

## Verification matrix

| Scenario | Expected result | Command |
| --- | --- | --- |
| Prerequisites complete | Produces expected workflow output and passes targeted check | `npm test` |
| Missing prerequisite | Stops cleanly and reports exact gap | `not yet verified` |

## Project evidence boundary

- Workflow structure checks do not substitute for executing the workflow on a real task.

## Sources

- Project workflow configuration and relevant command entrypoints.
