---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ccda3041255f99e6f99e8ed4763f57560e722e284a94f58a9ca22322585ffc6f
title: Build Salesforce Apps Faster with the Claude Code Plugin
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_headless360_cc_plugin.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_headless360_cc_plugin.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a0efec419b05389471f9e7e4e5e87cb332d708a6321fff08d603b64615320b46
description: Use natural language prompts to develop Salesforce apps with the Salesforce Development plugin for Claude Code. The plugin detects your Salesforce DX project environment and provides Salesforce-specific skills and org context through hosted Model Context Protocol (MCP) servers. You get AI-powered assistance to build, update, and maintain apps efficiently and quickly.
products:
  - Cross Cloud
release: "264"
---
# Build Salesforce Apps Faster with the Claude Code Plugin

Use natural language prompts to develop Salesforce apps with the Salesforce Development plugin for Claude Code. The plugin detects your Salesforce DX project environment and provides Salesforce-specific skills and org context through hosted Model Context Protocol (MCP) servers. You get AI-powered assistance to build, update, and maintain apps efficiently and quickly.

**Where:** The Salesforce Development Claude Code plugin is available from the [Claude Plugin Marketplace](https://claude.com/plugins/salesforce-development). The plugin works in any [Claude Code platform](https://code.claude.com/docs/en/platforms#where-to-run-claude-code) that can access your Salesforce DX project, as the CLI (terminal), Desktop, VS Code, and JetBrains IDEs.

**How:** First install the [prerequisite software](https://github.com/forcedotcom/sf-skills/tree/main/plugins/builder/salesforce-development#quick-start) on your computer. Then open Claude Code and run these commands to install the plugin and ensure it's activated:

```
/plugin install salesforce-development@claude-plugins-official
/reload-plugins
```

Run this command to read the Salesforce Development Welcome page that shows useful information about your environment and tips on what to do next:

```
/salesforce-development:welcome
```

Your next steps depend on whether you're an experienced or new Salesforce developer.

If you're an experienced Salesforce developer and have a DX project with metadata and code, open the DX project and enter natural language prompts in Claude Code to continue developing. Here are some sample prompts:

- Create an Apex service class to handle Account territory assignments.
- Generate a custom object called Project with fields for Name, Status, Due Date, and Owner.
- Deploy the current changes to my sandbox.
- Write a test class for AccountTerritoryService and run it.

If you're a new Salesforce developer, run this prompt to get started:

- Let's build something in Salesforce.

Claude shows basic information about Salesforce development and suggests initial prompts. For example, you can start with:

- Create a DX project called my-project.

Claude creates the project and tells you what to do next, such as authorizing and connecting an org. Try these prompts if you get stuck:

- What do I do now?
- What's the status?

What you do next depends on what you want to build: a custom object, an Apex class, a Lightning Web Component (LWC), or any other Salesforce customization. Simply enter a prompt and Claude Code handles the rest.

To learn technical details about the Salesforce Development Claude Code plugin, its list of skills, and so on, see this [GitHub repo](https://github.com/forcedotcom/sf-skills/tree/main/plugins/builder/salesforce-development). Enter issues or new feature suggestions in the [issues section](https://github.com/forcedotcom/sf-skills/issues).

#### See Also

- [Claude Plugin Marketplace](https://claude.com/plugins)
- [Salesforce Skills and Plugin GitHub Repo](https://github.com/forcedotcom/sf-skills/tree/main)
- [_Developer Center_: Salesforce Headless 360](https://developer.salesforce.com/developer-centers/headless-360)