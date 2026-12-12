# Toonderly — AI Cartoon Generator MCP Server & Agent Skill

Official **Model Context Protocol (MCP) Server** and **Agent Skill (`SKILL.md`)** for [AI Cartoon Generator (Toonderly)](https://aicartoongenerator.io).

Turn text prompts or reference photos into stylized cartoon, Pixar 3D, anime, comic, and handcrafted artwork directly inside **Claude Code**, **Cursor**, **Claude Desktop**, **Codex**, **Windsurf**, and **OpenClaw**—backed by Toonderly's production style presets, account credits, and R2 media storage.

- **Website**: [https://aicartoongenerator.io](https://aicartoongenerator.io)
- **Developer & MCP Docs**: [https://aicartoongenerator.io/mcp](https://aicartoongenerator.io/mcp)
- **Remote MCP Endpoint**: `https://aicartoongenerator.io/api/mcp` (Stateless Streamable HTTP)

---

## Available Tools

| Tool | Auth | Description |
| --- | --- | --- |
| `list_styles` | Free (No key) | List all supported cartoon & anime styles, modes (`text-to-image`, `image-to-image`), and aspect ratios. |
| `generate_cartoon` | API Key | Submit a cartoon/anime image generation task from a prompt or public HTTPS `imageUrl`. Returns `taskId` (or polls up to 18s when `waitForResult: true`). |
| `get_generation_task` | API Key | Poll a task by `taskId` and retrieve permanent R2 image and thumbnail URLs once complete. |
| `get_credits` | API Key | Inspect remaining account credits and active concurrency quota. |

---

## Get an API Key

1. Sign in at [https://aicartoongenerator.io/mcp](https://aicartoongenerator.io/mcp).
2. Click **Get API Key** (or open **Settings → API Keys**).
3. Create a personal key (`acg_live_...`) and copy it once.

> API keys are stored exclusively as SHA-256 hashes, consume your existing account credits, and can be revoked anytime.

---

## Option 1: Remote MCP Server (Recommended)

Works with **Cursor**, **Claude Desktop**, **Windsurf**, and any MCP client supporting **Streamable HTTP**—no local install required:

```json
{
  "mcpServers": {
    "toonderly": {
      "url": "https://aicartoongenerator.io/api/mcp",
      "headers": {
        "Authorization": "Bearer acg_live_YOUR_API_KEY"
      }
    }
  }
}
```

## Option 2: Local stdio MCP (`npx`)

For stdio-only MCP clients (Node.js 18+):

```json
{
  "mcpServers": {
    "toonderly": {
      "command": "npx",
      "args": ["-y", "github:CreamyMagic/toonderly-mcp"],
      "env": {
        "TOONDERLY_API_KEY": "acg_live_YOUR_API_KEY"
      }
    }
  }
}
```

## Option 3: Agent Skill (`SKILL.md`)

Install for **Claude Code**, **Codex**, or **OpenClaw**:

```bash
git clone https://github.com/CreamyMagic/toonderly-mcp.git
export TOONDERLY_API_KEY="acg_live_YOUR_API_KEY"

# List styles (free)
node toonderly-mcp/skills/ai-cartoon-generator/scripts/generate.mjs --list-styles

# Generate and download a cartoon image
node toonderly-mcp/skills/ai-cartoon-generator/scripts/generate.mjs \
  --style pixar-3d \
  --prompt "A cheerful corgi astronaut floating near Saturn" \
  --aspect-ratio 1:1 \
  --output ./corgi-cartoon.png
```

## REST API

All tools are also exposed as clean REST endpoints under `https://aicartoongenerator.io/api/v1/`:

- `GET /api/v1/styles` — Public style catalog
- `POST /api/v1/images/generate` — Submit text-to-image or image-to-image task
- `GET /api/v1/tasks/{taskId}` — Poll task status & R2 output URLs
- `GET /api/v1/credits` — Check remaining credits

## License

MIT © [Toonderly / AI Cartoon Generator](https://aicartoongenerator.io)
