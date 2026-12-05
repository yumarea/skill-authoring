import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../', import.meta.url));

function parseFrontmatter(text) {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  assert.ok(match, 'SKILL.md must start with YAML frontmatter');
  const nameMatch = match[1].match(/^name:\s*([a-z0-9-]+)\s*$/m);
  assert.ok(nameMatch, 'frontmatter must declare a kebab-case name');
  assert.match(match[1], /^description:/m, 'frontmatter must declare description');
  return { name: nameMatch[1], raw: match[1] };
}

function resolveRelativeLinks(markdown, baseFile) {
  const links = [...markdown.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)].map((m) => m[1]);
  for (const target of links) {
    if (/^(?:https?:|mailto:|#)/i.test(target)) continue;
    const clean = target.split('#')[0];
    const resolved = path.resolve(path.dirname(baseFile), clean);
    assert.ok(fs.existsSync(resolved), `broken relative link ${target} in ${path.relative(ROOT, baseFile)}`);
  }
}

test('package manifest ships every required skill file cleanly', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
  assert.equal(pkg.name, 'skill-authoring');
  assert.equal(pkg.license, 'Apache-2.0');
  for (const relative of pkg.files) {
    assert.ok(fs.existsSync(path.join(ROOT, relative)), `missing allowlisted file: ${relative}`);
  }
});

test('SKILL.md and README.md have valid frontmatter and working relative links', () => {
  const skillPath = path.join(ROOT, 'SKILL.md');
  const readmePath = path.join(ROOT, 'README.md');
  const skill = fs.readFileSync(skillPath, 'utf8');
  const readme = fs.readFileSync(readmePath, 'utf8');
  const meta = parseFrontmatter(skill);
  assert.equal(meta.name, 'skill-authoring');
  resolveRelativeLinks(skill, skillPath);
  resolveRelativeLinks(readme, readmePath);
});

test('templates and checklist satisfy structural quality contract', () => {
  const checklist = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/skill-audit-checklist.json'), 'utf8'));
  assert.equal(checklist.schemaVersion, 1);
  const impl = fs.readFileSync(path.join(ROOT, 'assets/implementation-skill-template.md'), 'utf8');
  const workflow = fs.readFileSync(path.join(ROOT, 'assets/workflow-skill-template.md'), 'utf8');

  for (const heading of checklist.profiles.baseRequiredSections) {
    assert.ok(impl.includes(`## ${heading}`), `implementation template missing ${heading}`);
    assert.ok(workflow.includes(`## ${heading}`), `workflow template missing ${heading}`);
  }
  for (const heading of checklist.profiles.implementation.additionalSections) {
    assert.ok(impl.includes(`## ${heading}`), `implementation template missing ${heading}`);
  }
});

test('no personal home paths or private emails appear in shipped files', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
  for (const relative of pkg.files) {
    const content = fs.readFileSync(path.join(ROOT, relative), 'utf8');
    assert.doesNotMatch(content, /\/Users\/|C:\\Users\\|@gmail\.com|@yahoo\.com/i, relative);
  }
});
