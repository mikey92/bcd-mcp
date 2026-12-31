# BCD: Remote Computer Control (PC, Mac, Desktop & Terminal)

<img src="logo.png" width="96" alt="BCD">

[![Website](https://img.shields.io/badge/Website-usebcd.com-2563eb?style=flat-square)](https://usebcd.com)
[![Add to ChatGPT](https://img.shields.io/badge/ChatGPT-Add_BCD_Plugin-10a37f?style=flat-square)](https://chatgpt.com/plugins/plugin_asdk_app_6aa078b2ea008191b4daa48f424d8030)
[![Add to Cursor](https://img.shields.io/badge/Cursor-1--Click_Install_MCP-000000?style=flat-square)](https://cursor.com/install-mcp?name=BCD&config=eyJ1cmwiOiJodHRwczovL2JjZC5zbmFjay13cmFwLmNvbS9tY3AifQ%3D%3D)
[![Add to VS Code](https://img.shields.io/badge/VS_Code-1--Click_Install_MCP-007ACC?style=flat-square)](https://vscode.dev/redirect?url=vscode%3Amcp%2Finstall%3F%257B%2522name%2522%253A%2522bcd%2522%252C%2522type%2522%253A%2522http%2522%252C%2522url%2522%253A%2522https%253A%252F%252Fbcd.snack-wrap.com%252Fmcp%2522%257D)
[![Glama MCP Score](https://glama.ai/mcp/connectors/com.snack-wrap.bcd/bcd/badges/score.svg)](https://glama.ai/mcp/connectors/com.snack-wrap.bcd/bcd)

[BCD](https://usebcd.com) connects ChatGPT, Gemini, Google Antigravity, Meta Muse, Cursor, VS Code, and Codex to your own **Windows PC, Mac, or Linux desktop and laptop** over Remote MCP — even from your phone. Run terminal and PowerShell commands, search and edit local files, update Excel, Word, and PDF documents without breaking formatting (backed by 1-click Undo), automate your logged-in Chrome or Edge browser and native desktop apps, and build Xcode iOS projects on a Mac.

- **Official Website:** [https://usebcd.com](https://usebcd.com)
- **Windows 10/11 Setup & PowerShell Guide:** [https://usebcd.com/windows](https://usebcd.com/windows)
- **Production MCP Endpoint:** `https://bcd.snack-wrap.com/mcp` (Streamable HTTP + OAuth 2.1 with PKCE)
- **Scoped Read-Only-First Directory Endpoint (39 tools):** `https://bcd.snack-wrap.com/mcp/directory`
- **Official MCP Registry ID:** `com.snack-wrap.bcd/bcd`
- **Full Machine-Readable Tool Reference (`llms-full.txt`):** [https://usebcd.com/llms-full.txt](https://usebcd.com/llms-full.txt)

This repository holds the official CLI connection helper (`npx bcd-mcp`) and MCP client manifests. BCD itself is a hosted OAuth 2.1 Remote MCP relay paired with a lightweight background agent installed on your computer.

## Quickstart CLI (`npx` from GitHub / npm, or Homebrew)

Run directly from GitHub with zero global install (Node.js 18+):

```bash
npx -y github:mikey92/bcd-mcp doctor
npx -y github:mikey92/bcd-mcp connect cursor
npx -y github:mikey92/bcd-mcp connect vscode
npx -y github:mikey92/bcd-mcp connect copilot
npx -y github:mikey92/bcd-mcp connect gemini
```

Or install on macOS / Linux via [Homebrew](https://github.com/mikey92/homebrew-bcd):

```bash
brew install mikey92/bcd/bcd
bcd-mcp doctor
```

## Local stdio MCP vs BCD Remote MCP

| Capability | Local stdio MCP / SSH Tunnels | BCD Remote MCP ([usebcd.com](https://usebcd.com)) |
| :--- | :--- | :--- |
| Works from **ChatGPT web & mobile AI apps** | No (`localhost` stdio only on same machine) | **Yes** (Streamable HTTP + OAuth 2.1, zero open inbound ports) |
| Default permission posture | Full shell access on launch | **Starts read-only** inside approved folders (per-computer toggles) |
| Multi-computer switching & sleeping laptops | Single local machine; fails when lid closes | **Windows 10/11 PC + Mac + Linux** on one account + offline task queue |
| Lossless Excel, Word, PDF & Undo | Generic shell scripts | **Built-in structured tools** ([Excel](https://usebcd.com/apps/excel), [Word](https://usebcd.com/apps/word), [PDF with OCR](https://usebcd.com/apps/pdf), [iWork](https://usebcd.com/apps/iwork), [Apple Notes](https://usebcd.com/apps/notes), 1-click Undo) |
| Native desktop UI, browser & iOS Xcode | Separate setup | **Logged-in browser automation**, Mac & Windows UI snapshots, [iOS Xcode & TestFlight](https://usebcd.com/ios) |

Detailed architecture & pricing comparisons:
- [BCD vs Desktop Commander Remote MCP](https://usebcd.com/compare/desktop-commander)
- [BCD vs Shellway (Remote PC & Terminal)](https://usebcd.com/compare/shellway)
- [BCD vs Local MCP over ngrok / Cloudflare Tunnel](https://usebcd.com/compare/local-mcp-ngrok)
- [BCD vs ChatGPT Remote Connections](https://usebcd.com/compare/chatgpt-remote)
- [BCD vs OpenClaw](https://usebcd.com/compare/openclaw)

## 1. Install the agent on your computer

Create a free account at [usebcd.com](https://usebcd.com) (or `https://bcd.snack-wrap.com/signup`), then run one line on the computer you want to connect:

**macOS or Linux (Terminal):**

```bash
curl -fsSL https://bcd.snack-wrap.com | bash
```

**Windows 10 / 11 (PowerShell or `Win + R`):**

```powershell
irm https://bcd.snack-wrap.com/install.ps1 | iex
```

Your browser opens to approve the computer and pick its initial permissions. The background service starts automatically at login and reconnects after sleep with zero open ports.

## 2. Connect your AI app

- **ChatGPT (Web, Desktop & Mobile):** Install **BCD: Remote Computer Control** from the [Official ChatGPT Plugin Directory](https://chatgpt.com/plugins/plugin_asdk_app_6aa078b2ea008191b4daa48f424d8030), or connect `https://bcd.snack-wrap.com/mcp` via OAuth.
- **Google Antigravity (IDE, Remote Agents & Mobile):** `agy plugin install https://github.com/mikey92/bcd-antigravity-plugin` — Guide: [usebcd.com/help/connect-antigravity](https://usebcd.com/help/connect-antigravity)
- **Gemini (Web & Gemini CLI):** `gemini extensions install https://github.com/mikey92/bcd-mcp` — Guide: [usebcd.com/help/connect-gemini](https://usebcd.com/help/connect-gemini)
- **Meta Muse & Muse Code:** Guide: [usebcd.com/help/connect-muse](https://usebcd.com/help/connect-muse)
- **Codex CLI:** `codex mcp add bcd --url https://bcd.snack-wrap.com/mcp`
- **Cursor:** Install via [bcd-cursor-plugin](https://github.com/mikey92/bcd-cursor-plugin) or add `{ "mcpServers": { "bcd": { "url": "https://bcd.snack-wrap.com/mcp" } } }` to `~/.cursor/mcp.json`
- **VS Code & GitHub Copilot CLI:** `copilot plugin install mikey92/bcd-mcp` or `code --add-mcp '{"name":"bcd","type":"http","url":"https://bcd.snack-wrap.com/mcp"}'`

More IDE and CLI instructions: [usebcd.com/help/connect-coding-apps](https://usebcd.com/help/connect-coding-apps)

## Popular Workflows & Integrations

- **Spreadsheets & Documents:** [Excel (`.xlsx` / `.xlsm`)](https://usebcd.com/apps/excel) · [PDF & Korean/English OCR](https://usebcd.com/apps/pdf) · [Word (`.docx`)](https://usebcd.com/apps/word) · [Pages, Numbers & Keynote](https://usebcd.com/apps/iwork)
- **macOS & Developer Tools:** [Apple Notes](https://usebcd.com/apps/notes) · [iOS Xcode, Simulator & TestFlight](https://usebcd.com/ios) · [Google Antigravity](https://usebcd.com/apps/antigravity)
- **Free Agent Readiness Checker (SEO · AEO · GEO · WEO · AXO):** [usebcd.com/tools/agent-ready](https://usebcd.com/tools/agent-ready)

## Security, Verification & Pricing

- **Cryptographic Verification & CycloneDX 1.5 SBOM:** Every agent update is signed with Ed25519 and verified before execution. Inspect pinned public keys and live SHA-256 digests at [usebcd.com/security#verification](https://usebcd.com/security#verification) and [usebcd.com/security/sbom.json](https://usebcd.com/security/sbom.json).
- **Plans:** 1 computer is free indefinitely for core file, terminal, paginated search, and Excel/Word/PowerPoint/PDF tools (7,500 calls/month, no credit card; new accounts include a 14-day Personal trial for up to 3 computers and full browser/desktop UI automation). Paid plans with unlimited monthly calls and full automation start at $3.99/month: [usebcd.com/pricing](https://usebcd.com/pricing)
- **Policies & Help:** [Security](https://usebcd.com/security) · [Privacy Policy](https://usebcd.com/privacy) · [Terms of Service](https://usebcd.com/terms) · [Support](https://usebcd.com/support)

## License

The files in this repository are licensed under the MIT License (`LICENSE`). The hosted BCD relay and desktop agent are governed by [usebcd.com/terms](https://usebcd.com/terms).
