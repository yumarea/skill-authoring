# Composable Skill Authoring Workflow

## 1. Scope and ownership

1. Start from realistic user requests and one stable decision surface. Reuse an existing capability before adding a new Skill.
2. Preserve authoritative project owners (requirements, design, implementation, verification). A router selects work; method Skills own reusable rules. Keep one authoritative source per rule.
3. Preserve each client's invocation policy. Do not assume frontmatter options beyond `name` and `description` behave identically across clients.

## 2. Entrypoint and conditional references

1. Write `description` with concrete triggers and scopes so clients route accurately. Separate distinct trigger situations rather than listing synonyms.
2. Keep common decisions and mandatory boundaries in `SKILL.md`. Move long branch procedures into `references/*.md` with explicit "when to read" pointers.
3. Split when branches need materially different context or long linear checklists cause premature completion. Short self-contained methods need no extra router.
4. Avoid duplicating commands, dependency versions, or file lists that can be read cheaply from the repository.

## 3. Choose the quality profile

- **Implementation profile**: teaches concrete coding shapes and boundaries. Requires all base sections plus `Correct implementation shape` and `Incorrect implementation shape`, each with one non-trivial fenced code block (never bare paths or placeholders).
- **Workflow profile**: teaches a repeatable engineering process. Requires all base sections and at least 3 numbered steps in `Decision flow`, each naming an executable action, an observable output, and the condition to advance.

### Required base sections

1. `When to use` (bullet list of concrete trigger cases)
2. `When not to use` (bullet list of explicit non-trigger cases)
3. `Required invariants` (non-negotiable constraints)
4. `Decision flow` (numbered steps >= 3)
5. `Exceptions and escalation` (what stops automation and requires owner input)
6. `Verification matrix` (Markdown table with Scenario, Expected result, Command or evidence status)
7. `Project evidence boundary` (what the checks prove vs leave unverified)
8. `Sources` (cited primary sources or repository paths, no volatile `file:line` references)

## 4. Observable completion checks

Validate every new or split Skill with the smallest check that can falsify it:

- **Matching request**: the required branch and rule set are reachable.
- **Non-matching request**: unrelated references stay unloaded.
- **Realistic task**: executing the guidance yields a reviewable artifact with boundaries intact.
- **Missing evidence**: missing prerequisites produce an explicit gap instead of fabricated success.
