#!/usr/bin/env node
// Official zero-dependency CLI helper for BCD: Remote Computer Control (https://usebcd.com).
import { execFileSync } from 'node:child_process';
import process from 'node:process';

const AUTH_BASE_URL = 'https://bcd.snack-wrap.com';
const WEBSITE_URL = 'https://usebcd.com';
const MCP_URL = `${AUTH_BASE_URL}/mcp`;
const DIRECTORY_MCP_URL = `${AUTH_BASE_URL}/mcp/directory`;
const GUIDE_URL = `${WEBSITE_URL}/guides/mcp-connector`;
const CHATGPT_URL = 'https://chatgpt.com/plugins/plugin_asdk_app_6aa078b2ea008191b4daa48f424d8030';
const CURSOR_URL = 'https://cursor.com/install-mcp?name=BCD&config=' + encodeURIComponent(Buffer.from(JSON.stringify({ url: MCP_URL })).toString('base64'));
const VSCODE_DEEPLINK = 'vscode:mcp/install?' + encodeURIComponent(JSON.stringify({ name: 'bcd', type: 'http', url: MCP_URL }));
const VSCODE_URL = 'https://vscode.dev/redirect?url=' + encodeURIComponent(VSCODE_DEEPLINK);
const GLAMA_URL = 'https://glama.ai/mcp/connectors/com.snack-wrap.bcd/bcd';

export const ALLOWED_URLS = Object.freeze(new Set([
  WEBSITE_URL,
  AUTH_BASE_URL,
  `${AUTH_BASE_URL}/signup`,
  `${AUTH_BASE_URL}/dashboard`,
  GUIDE_URL,
  CHATGPT_URL,
  CURSOR_URL,
  VSCODE_URL,
  GLAMA_URL
]));

export function openSafeUrl(url, platform = process.platform) {
  if (!ALLOWED_URLS.has(url)) {
    throw new Error(`Refusing to open non-whitelisted URL: ${url}`);
  }
  if (platform === 'darwin') {
    execFileSync('open', [url], { stdio: 'ignore' });
  } else if (platform === 'win32') {
    execFileSync(
      'powershell.exe',
      ['-NoProfile', '-NonInteractive', '-Command', 'Start-Process -FilePath $env:BCD_OPEN_URL'],
      { env: { ...process.env, BCD_OPEN_URL: url }, stdio: 'ignore', windowsHide: true }
    );
  } else {
    execFileSync('xdg-open', [url], { stdio: 'ignore' });
  }
}

function printHelp() {
  const isWin = process.platform === 'win32';
  const installLine = isWin
    ? 'irm https://bcd.snack-wrap.com/install.ps1 | iex'
    : 'curl -fsSL https://bcd.snack-wrap.com | bash';
  console.log([
    'BCD: Remote Computer Control - MCP Connection Helper',
    '',
    `  Website:       ${WEBSITE_URL}`,
    `  MCP Endpoint:  ${MCP_URL} (Streamable HTTP + OAuth 2.1)`,
    `  Scoped (39t):  ${DIRECTORY_MCP_URL} (read-only start, local files, Excel, Word & PDF)`,
    '',
    '1. Install the background agent on this computer (0 open ports, starts read-only):',
    `   ${installLine}`,
    '',
    '2. Connect your AI client:',
    '   npx bcd-mcp connect chatgpt       Open BCD in ChatGPT Directory',
    '   npx bcd-mcp connect cursor        Open 1-click Cursor MCP install link',
    '   npx bcd-mcp connect vscode        Add BCD to VS Code (or open 1-click redirect)',
    '   npx bcd-mcp connect codex         Add BCD to Codex CLI',
    '   npx bcd-mcp connect gemini        Print Gemini CLI extension command',
    '   npx bcd-mcp connect guides        Open multi-client setup guide',
    '   npx bcd-mcp config                Print mcp.json snippet for any MCP client',
    '   npx bcd-mcp doctor                Verify remote MCP endpoint & server card health',
    ''
  ].join('\n'));
}

async function runDoctor() {
  const cardUrl = `${AUTH_BASE_URL}/.well-known/mcp.json`;
  try {
    const res = await fetch(cardUrl, {
      headers: { accept: 'application/json' },
      signal: AbortSignal.timeout(10_000)
    });
    if (!res.ok) {
      console.error(`BCD server card check failed: HTTP ${res.status}`);
      process.exitCode = 1;
      return;
    }
    const text = await res.text();
    JSON.parse(text);
    console.log(`OK ${cardUrl} (HTTP ${res.status}, ${text.length} bytes)`);
    console.log(`MCP endpoint ready: ${MCP_URL}`);
  } catch (err) {
    console.error(`BCD connectivity check failed: ${err?.message || err}`);
    process.exitCode = 1;
  }
}

function connectClient(rawClient, { dryRun = false } = {}) {
  const client = String(rawClient || '').trim().toLowerCase();
  if (!client) {
    printHelp();
    return;
  }
  const isWin = process.platform === 'win32';
  if (client === 'chatgpt') {
    console.log(`ChatGPT Directory:        ${CHATGPT_URL}`);
    if (!dryRun) try { openSafeUrl(CHATGPT_URL); } catch {}
    return;
  }
  if (client === 'cursor') {
    console.log(`Cursor 1-click install:   ${CURSOR_URL}`);
    if (!dryRun) try { openSafeUrl(CURSOR_URL); } catch {}
    return;
  }
  if (client === 'vscode' || client === 'vs-code') {
    const payload = JSON.stringify({ name: 'bcd', type: 'http', url: MCP_URL });
    if (!dryRun && !isWin) {
      try {
        execFileSync('code', ['--add-mcp', payload], { stdio: 'inherit' });
        console.log('Added BCD to VS Code via `code --add-mcp`.');
        return;
      } catch {}
    }
    if (!dryRun) try { openSafeUrl(VSCODE_URL); } catch {}
    console.log(`VS Code 1-click install:  ${VSCODE_URL}`);
    console.log(`Or run: code --add-mcp '${payload}'`);
    return;
  }
  if (client === 'codex') {
    if (!dryRun && !isWin) {
      try {
        execFileSync('codex', ['mcp', 'add', 'bcd', '--url', MCP_URL], { stdio: 'inherit' });
        return;
      } catch {}
    }
    console.log(`Run in terminal:\n  codex mcp add bcd --url ${MCP_URL}`);
    return;
  }
  if (client === 'gemini') {
    console.log('Run in terminal:\n  gemini extensions install https://github.com/mikey92/bcd-mcp');
    return;
  }
  if (client === 'copilot') {
    console.log('Run in terminal:\n  copilot plugin install mikey92/bcd-mcp');
    return;
  }
  if (client === 'antigravity' || client === 'agy') {
    console.log('Run in terminal:\n  agy plugin install https://github.com/mikey92/bcd-antigravity-plugin');
    return;
  }
  if (client === 'guides' || client === 'web') {
    console.log(`Setup guide:              ${GUIDE_URL}`);
    if (!dryRun) try { openSafeUrl(GUIDE_URL); } catch {}
    return;
  }
  console.error(`Unknown client "${client}". Supported: chatgpt, cursor, vscode, codex, gemini, copilot, antigravity, guides.`);
  process.exitCode = 1;
}

const isMain = process.argv[1] && (process.argv[1].endsWith('/bcd-mcp.mjs') || process.argv[1].endsWith('\\bcd-mcp.mjs') || process.argv[1].endsWith('/bcd-mcp'));
if (isMain) {
  const args = process.argv.slice(2);
  const dryRun = args.includes('--dry-run');
  const positional = args.filter(a => !a.startsWith('-'));
  const cmd = (positional[0] || 'help').toLowerCase();

  if (cmd === 'help' || args.includes('--help') || args.includes('-h')) {
    printHelp();
  } else if (cmd === 'config' || cmd === 'json') {
    console.log(JSON.stringify({ mcpServers: { bcd: { url: MCP_URL } } }, null, 2));
  } else if (cmd === 'doctor' || cmd === 'status') {
    await runDoctor();
  } else if (cmd === 'connect') {
    connectClient(positional[1], { dryRun });
  } else if (cmd === 'open') {
    console.log(`Opening ${AUTH_BASE_URL}/dashboard`);
    if (!dryRun) try { openSafeUrl(`${AUTH_BASE_URL}/dashboard`); } catch {}
  } else {
    console.error(`Unknown command "${cmd}". Run \`npx bcd-mcp --help\`.`);
    process.exitCode = 1;
  }
}
