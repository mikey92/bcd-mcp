import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ALLOWED_URLS, buildPickupStarter, normalizeHandoffRole, openSafeUrl, writeHandoffRules } from '../bin/bcd-mcp.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const cli = path.join(here, '..', 'bin', 'bcd-mcp.mjs');
const src = fs.readFileSync(cli, 'utf8').split('\n').filter(line => !line.trimStart().startsWith('//')).join('\n');

assert.doesNotMatch(src, /\bshell\s*:\s*true\b/, 'CLI must never enable shell: true');
assert.doesNotMatch(src, /\bexec\s*\(/, 'CLI must never call child_process.exec');

assert.throws(() => openSafeUrl('https://untrusted.example.com'), /Refusing to open non-whitelisted URL/);
assert.throws(() => openSafeUrl('http://bcd.snack-wrap.com'), /Refusing to open non-whitelisted URL/);
for (const u of ALLOWED_URLS) {
  assert.ok(u.startsWith('https://'), `Allowed URL must be HTTPS: ${u}`);
}

const cfg = JSON.parse(execFileSync(process.execPath, [cli, 'config'], { encoding: 'utf8' }));
assert.equal(cfg.mcpServers.bcd.url, 'https://bcd.snack-wrap.com/mcp');

for (const client of ['chatgpt', 'cursor', 'vscode', 'codex', 'gemini', 'copilot', 'antigravity', 'guides']) {
  const out = execFileSync(process.execPath, [cli, 'connect', client, '--dry-run'], { encoding: 'utf8' });
  assert.ok(out.length > 10, `connect ${client} output non-empty`);
}

// Role validation & pickup starter
assert.equal(normalizeHandoffRole('IDE'), 'ide');
assert.throws(() => normalizeHandoffRole('owner'), /Invalid BCD handoff role/);
assert.throws(() => normalizeHandoffRole('bcd'), /Invalid BCD handoff role/);
assert.throws(() => normalizeHandoffRole('../bad'), /Invalid BCD handoff role/);
assert.match(buildPickupStarter('code'), /check_inbox\(name="code"\)/);

// Symlink-safe handoff rule writer + CLI subcommands
const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'bcd-mcp-handoff-'));
try {
  const created = writeHandoffRules(tmpDir, 'all', { role: 'ide' });
  assert.equal(created.length, 2);
  const cursorRule = fs.readFileSync(path.join(tmpDir, '.cursor', 'rules', 'bcd-handoff.mdc'), 'utf8');
  const copilotRule = fs.readFileSync(path.join(tmpDir, '.github', 'instructions', 'bcd-handoff.instructions.md'), 'utf8');
  assert.match(cursorRule, /name: "ide"/);
  assert.match(copilotRule, /workSessionId/);

  // Refuses overwriting existing rule without --force
  assert.throws(() => writeHandoffRules(tmpDir, 'cursor', { role: 'ide' }), /already exists/);
  // Updates cleanly with force: true
  writeHandoffRules(tmpDir, 'cursor', { role: 'code', force: true });
  assert.match(fs.readFileSync(path.join(tmpDir, '.cursor', 'rules', 'bcd-handoff.mdc'), 'utf8'), /name: "code"/);

  // Symlink protection: refuses symlinked target file AND symlinked directory
  const outsideFile = path.join(tmpDir, 'outside.txt');
  fs.writeFileSync(outsideFile, 'DO_NOT_CLOBBER');
  const symProj = path.join(tmpDir, 'sym-proj');
  fs.mkdirSync(path.join(symProj, '.cursor', 'rules'), { recursive: true });
  fs.symlinkSync(outsideFile, path.join(symProj, '.cursor', 'rules', 'bcd-handoff.mdc'));
  assert.throws(() => writeHandoffRules(symProj, 'cursor', { force: true }), /symbolic link/);
  assert.equal(fs.readFileSync(outsideFile, 'utf8'), 'DO_NOT_CLOBBER');

  const symDirProj = path.join(tmpDir, 'sym-dir-proj');
  const outsideDir = path.join(tmpDir, 'outside-dir');
  fs.mkdirSync(symDirProj);
  fs.mkdirSync(outsideDir);
  fs.symlinkSync(outsideDir, path.join(symDirProj, '.cursor'));
  assert.throws(() => writeHandoffRules(symDirProj, 'cursor', { force: true }), /symbolic link/);

  // CLI end-to-end: pickup + connect cursor --handoff --dry-run
  const cliProj = path.join(tmpDir, 'cli-proj');
  fs.mkdirSync(cliProj);
  const pickupOut = execFileSync(process.execPath, [cli, 'pickup', '--role', 'ide'], { cwd: cliProj, encoding: 'utf8' });
  assert.match(pickupOut, /\/pickup/);
  const connOut = execFileSync(process.execPath, [cli, 'connect', 'cursor', '--handoff', '--role', 'ide', '--dry-run'], { cwd: cliProj, encoding: 'utf8' });
  assert.match(connOut, /bcd-handoff\.mdc/);
  assert.ok(fs.existsSync(path.join(cliProj, '.cursor', 'rules', 'bcd-handoff.mdc')));
} finally {
  fs.rmSync(tmpDir, { recursive: true, force: true });
}

const unknownClient = spawnSync(process.execPath, [cli, 'connect', 'invalid-client', '--dry-run'], { encoding: 'utf8' });
assert.equal(unknownClient.status, 1, 'unknown client exits 1');

const unknownCmd = spawnSync(process.execPath, [cli, 'invalid-subcmd'], { encoding: 'utf8' });
assert.equal(unknownCmd.status, 1, 'unknown subcommand exits 1');


// Manifest presence & version sync guard
const repoRoot = path.resolve(path.dirname(cli), '..');
const pkgVer = JSON.parse(fs.readFileSync(path.join(repoRoot, 'package.json'), 'utf8')).version;
for (const rel of ['server.json', 'plugin.json', '.cursor-plugin/plugin.json', 'gemini-extension.json']) {
  const m = JSON.parse(fs.readFileSync(path.join(repoRoot, rel), 'utf8'));
  assert.equal(m.version, pkgVer, rel + ' version matches package.json');
}
assert.ok(fs.existsSync(path.join(repoRoot, '.vscode', 'mcp.json')), '.vscode/mcp.json exists');

console.log('BCD_MCP_CLI_TEST_PASS');
