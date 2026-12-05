---
name: example-implementation-skill
description: >-
  Enforce a single implementation boundary when modifying module entrypoints or public contracts.
---

# Example Implementation Skill

## When to use

- Adding or changing a public handler, boundary validator, or persistence method in the target module.

## When not to use

- Do not load for documentation-only edits, formatting changes, or unrelated modules.

## Required invariants

- Keep transport parsing, authorization checks, and persistence boundaries explicit and cohesive.
- Validate untrusted input at the boundary before mutating state.

## Decision flow

1. Read the owning module entrypoint and its existing boundary schema before editing.
2. Isolate input validation and authorization in the boundary guard rather than inside helpers.
3. Add or update targeted success, invalid-input, and unauthorized-actor tests at the public interface.

## Correct implementation shape

```js
export async function updateResource(actor, id, input, store) {
  if (!actor?.id) throw new Error('Unauthorized actor');
  const parsed = parseInput(input);
  return store.saveIfOwned(id, actor.id, parsed);
}
```

## Incorrect implementation shape

```js
export async function updateResource(actor, id, input, store) {
  // Missing actor check and blind spread allow privilege/field tampering.
  return store.saveRaw(id, { ...input, actorId: actor?.id });
}
```

## Exceptions and escalation

- If ownership rules or external side-effect semantics are ambiguous, stop and ask the owner before writing code.

## Verification matrix

| Scenario | Expected result | Command |
| --- | --- | --- |
| Valid owner update | Persists validated fields and returns updated state | `npm test` |
| Missing actor or invalid input | Rejects before persistence write | `npm test` |

## Project evidence boundary

- Neutral code shapes illustrate boundary structure; real project paths and test results must be verified in the target repository.

## Sources

- Owning module entrypoint and contract tests (cite stable `path` + `symbol`, not line numbers).
