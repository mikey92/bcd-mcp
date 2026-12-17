# BCD: Remote Computer Control

<img src="logo.png" width="96" alt="BCD">

[![Add to ChatGPT](https://img.shields.io/badge/ChatGPT-Add_BCD_Plugin-10a37f?style=flat-square)](https://chatgpt.com/plugins/plugin_asdk_app_6aa078b2ea008191b4daa48f424d8030)
[![Add to Cursor](https://img.shields.io/badge/Cursor-1--Click_Install_MCP-000000?style=flat-square)](https://cursor.com/install-mcp?name=BCD&config=eyJ1cmwiOiJodHRwczovL2JjZC5zbmFjay13cmFwLmNvbS9tY3AifQ%3D%3D)
[![Add to VS Code](https://img.shields.io/badge/VS_Code-1--Click_Install_MCP-007ACC?style=flat-square)](https://vscode.dev/redirect?url=vscode%3Amcp%2Finstall%3F%257B%2522name%2522%253A%2522bcd%2522%252C%2522type%2522%253A%2522http%2522%252C%2522url%2522%253A%2522https%253A%252F%252Fbcd.snack-wrap.com%252Fmcp%2522%257D)
[![Glama MCP Score](https://glama.ai/mcp/connectors/com.snack-wrap.bcd/bcd/badges/score.svg)](https://glama.ai/mcp/connectors/com.snack-wrap.bcd/bcd)

BCD lets ChatGPT, Codex, Gemini and other MCP clients work on a computer you own: read and edit files, run shell commands, work with PDFs, Word documents and spreadsheets, drive a browser, and control Mac and Windows apps. It works from the AI app on your phone too, so you can ask for something on your computer at home while you are out.

- Website: https://bcd.snack-wrap.com
- MCP endpoint: `https://bcd.snack-wrap.com/mcp` (Streamable HTTP, OAuth)
- Official MCP Registry name: `com.snack-wrap.bcd/bcd`

This repository holds the connection files for MCP clients. BCD itself is a hosted service plus a small agent you install on your computer; its source is not in this repository.

## Quickstart CLI (`npx` or Homebrew)

```bash
npx bcd-mcp
npx bcd-mcp connect cursor
npx bcd-mcp connect vscode
npx bcd-mcp doctor
```

Or install on macOS / Linux via Homebrew:

```bash
brew install mikey92/bcd/bcd
bcd-mcp doctor
```

## Local stdio MCP vs BCD Remote MCP

| Capability | Local stdio MCP (e.g. Desktop Commander) | BCD (`https://bcd.snack-wrap.com/mcp`) |
| :--- | :--- | :--- |
| Works from **ChatGPT web & mobile AI apps** | No (local stdio only on same desktop) | **Yes** (Streamable HTTP + OAuth 2.1, 0 open ports) |
| Default permission posture | Full shell access on launch | **Read-only start** (per-device toggles in dashboard) |
| Multi-computer switching | Single local machine | **Mac + Windows 10/11 + Linux** on one account |
| Native Office / iWork / Xcode tools | Generic shell scripts | **120+ structured tools** (PDF, Word, Excel, Keynote/Pages/Numbers, UI automation, Xcode) |

## How it works

1. You install the BCD agent on a Mac, Windows or Linux computer. It runs in the background and connects out to BCD; no ports are opened on your computer.
2. You add the MCP endpoint to your AI app and sign in with your BCD account.
3. The AI app calls BCD's tools, and the agent runs them on your computer. A new computer starts read-only; writing files, running commands, controlling apps and the clipboard are each turned on by you in the dashboard.

## 1. Install the agent on your computer

Create a free account at https://bcd.snack-wrap.com/signup, then on the computer you want to use:

macOS or Linux, in Terminal:

```bash
curl -fsSL https://bcd.snack-wrap.com | bash
```

Windows, in PowerShell:

```powershell
irm https://bcd.snack-wrap.com/install.ps1 | iex
```

A browser page opens to approve the computer. The agent starts again by itself when you sign in to the computer and reconnects after sleep.

## 2. Connect your AI app

**Claude (web, desktop, phone)**: Settings → Connectors → Add custom connector. Name `BCD`, address `https://bcd.snack-wrap.com/mcp`. Step by step: https://bcd.snack-wrap.com/help/connect-claude

**ChatGPT**: add the BCD app, or in Developer mode (Settings → Apps → Advanced settings) create an app with the address `https://bcd.snack-wrap.com/mcp` and keep OAuth.

**Gemini (web Developer Mode)**: Settings → Developer Mode → Create new with `https://bcd.snack-wrap.com/mcp`. Step by step: https://bcd.snack-wrap.com/help/connect-gemini

**Codex CLI**

```bash
codex mcp add bcd --url https://bcd.snack-wrap.com/mcp
```

**Claude Code**

```bash
claude mcp add --transport http bcd https://bcd.snack-wrap.com/mcp
```

or as a plugin from this repository:

```bash
claude plugin marketplace add mikey92/bcd-mcp
claude plugin install bcd@bcd-mcp
```

**Gemini CLI**

```bash
gemini extensions install https://github.com/mikey92/bcd-mcp
```

then `/mcp auth bcd` to sign in.

**Cursor** (`~/.cursor/mcp.json`) and other clients that take a JSON entry:

```json
{
  "mcpServers": {
    "bcd": { "url": "https://bcd.snack-wrap.com/mcp" }
  }
}
```

**VS Code**

```bash
code --add-mcp '{"name":"bcd","type":"http","url":"https://bcd.snack-wrap.com/mcp"}'
```

Every client opens the BCD sign-in page the first time; there is no API key to copy.

## What you can ask for

- "Sort my Downloads folder into subfolders by file type."
- "Read the invoice PDFs in Documents/Invoices and put the totals in a spreadsheet."
- "How much disk space is left, and which folders are the largest?"
- "Run the tests in ~/Projects/app and show me what failed."

## Tools

120 tools, grouped: files (read, write, search, move, copy), shell commands and long-running processes, PDF, Word and spreadsheet reading and editing, a browser (open, click, type, read), Mac and Windows apps through native accessibility and UI automation, screenshots, the clipboard, saved workflows and schedules, and iOS builds on a Mac. The full list with parameters: https://bcd.snack-wrap.com/llms-full.txt

## Plans

Free covers one computer and 7,500 tool calls a month (new accounts start with a two-week free trial of Personal). Paid plans add computers and unlimited tool calls: https://bcd.snack-wrap.com/pricing

## Help

- Connect Codex, Cursor, Windsurf, Gemini CLI and other coding apps: https://bcd.snack-wrap.com/help/connect-coding-apps
- A computer shows as offline: https://bcd.snack-wrap.com/help/computer-not-found
- Security: https://bcd.snack-wrap.com/security
- Privacy: https://bcd.snack-wrap.com/privacy
- Support: https://bcd.snack-wrap.com/support

## License

The files in this repository are under the MIT License. The BCD service and its agent are not part of this repository and are covered by https://bcd.snack-wrap.com/terms.
