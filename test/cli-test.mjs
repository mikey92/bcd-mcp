import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ALLOWED_URLS, openSafeUrl } from '../bin/bcd-mcp.mjs';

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

const unknownClient = spawnSync(process.execPath, [cli, 'connect', 'invalid-client', '--dry-run'], { encoding: 'utf8' });
assert.equal(unknownClient.status, 1, 'unknown client exits 1');

const unknownCmd = spawnSync(process.execPath, [cli, 'invalid-subcmd'], { encoding: 'utf8' });
assert.equal(unknownCmd.status, 1, 'unknown subcommand exits 1');

console.log('BCD_MCP_CLI_TEST_PASS');
