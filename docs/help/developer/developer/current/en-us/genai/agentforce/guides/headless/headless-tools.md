---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 174ee7f4eb957228e3dfff33d063699f6be4bae497bce2d8e391dd007ef90a0e
title: Headless Development Tools
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/headless/headless-tools.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/headless-tools.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8f8350a01429183c77b693e8a097704b8846d3057059c5407d96a2326ac10245
products:
  - Agentforce
---
# Headless Development Tools

Headless Agentforce development doesn't lock you into a single toolchain. Drive the entire agent lifecycle — build, deploy, test, debug — from an AI-powered IDE, a general-purpose coding agent, or Salesforce CLI. The right choice for you depends on your preferences and the requirements for your development environment.

Two common starting points are Agentforce Vibes or third-party AI coding tools, such as Claude Code, grounded with the [Salesforce skills library](https://developer.salesforce.com/docs/ai/agentforce/agentforce/skills-plugins/skills-plugins.md).

## Agentforce Vibes

[Agentforce Vibes](https://developer.salesforce.com/docs/ai/agentforce/vs-code-extension.md) is Salesforce's AI-powered VS Code extension. It comes prepackaged with the Salesforce skills library so that the coding agent already knows how to scaffold projects, generate Agent Script, deploy metadata, and run tests without any extra setup.

The advantages include:

- **Zero configuration for Salesforce work** — Skills are included so that Vibes understands Agentforce conventions from your first prompt.
- **Deep platform integration** — Live preview sessions, the Agentforce DX panel, and org-aware commands are wired into the IDE.
- **Up-to-date skills** — Vibes automatically updates the skills so that you get current best practices for the Agentforce development lifecycle without having to manually keep skills in sync with the latest versions.

## Third-Party AI Coding Tools

Coding agents such as Claude Code, Codex, and Cursor don't ship with Salesforce context. To ground them, install the [Salesforce skills library](https://developer.salesforce.com/docs/ai/agentforce/agentforce/skills-plugins/skills-plugins.md) globally or in your project directory:

```bash
npx skills add forcedotcom/sf-skills
```

After installation, skills such as `developing-agentforce`, `testing-agentforce`, and `observing-agentforce` activate automatically based on the task.

The `salesforce-development` Plugin on Claude Code includes the Salesforce Skills Library. See [Agentforce Plugins and Skills](https://developer.salesforce.com/docs/ai/agentforce/agentforce/skills-plugins/skills-plugins.md).

The advantages of third-party AI coding tools include:

- **Work in the tool you already use** — Keep your existing coding agent and workflows instead of switching IDEs for Salesforce work.
- **Composable with other skills** — Layer Salesforce skills alongside skills for your other development work in the same tool.
- **Model and vendor choice** — Pick the underlying model and coding agent that fit your team, budget, and evaluation criteria.

## Lower-Level Tools

To drive headless development, you can also use one of these lower-level tools:

- **[Salesforce CLI](https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference/cli_reference.htm)** — Scaffold, deploy, preview, and test agents from the terminal or a continuous integration (CI) system.
- **[Agent Script](https://developer.salesforce.com/docs/ai/agentforce/agentforce/agent-script/agent-script.md)** — Author the declarative format that defines your agent's sub-agents, routing, instructions, and actions.
- **[MCP Servers](https://developer.salesforce.com/docs/ai/agentforce/mcp.md)** — Use Salesforce's Model Context Protocol (MCP) solutions, such as the Salesforce DX MCP Server and Salesforce Hosted MCP Servers, to enable AI applications to securely interact with your orgs, data, and services through pre-built connections.
- **[Agent API](https://developer.salesforce.com/docs/ai/agentforce/agentforce/agent-api/agent-api.md) and other Salesforce APIs** — Invoke agents and read or write platform data from any runtime.

Headless development opens a world of tool possibilities. Choose your own adventure!

## See Also

- [Headless Agentforce Development](https://developer.salesforce.com/docs/ai/agentforce/guide/headless.md)
- [Agentforce Plugins and Skills](https://developer.salesforce.com/docs/ai/agentforce/agentforce/skills-plugins/skills-plugins.md)
- [Agentforce Vibes Extension](https://developer.salesforce.com/docs/ai/agentforce/vs-code-extension.md)
- [MCP Solutions for Developers](https://developer.salesforce.com/docs/ai/agentforce/mcp.md)
