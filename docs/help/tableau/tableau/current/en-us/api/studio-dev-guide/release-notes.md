---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: abe8983dca49bd8e2eacb55362d3fc6230ab4b83e6c1b6497f8eb98e60921a0b
title: Release Notes
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/studio-dev-guide/release-notes.md
canonical_url: https://help.tableau.com/current/api/studio-dev-guide/en-us/release-notes.html
source_site: help.tableau.com
content_type: documentation
content_hash: a58112620867d0d5dbdc581894b9c25dcd492b38968aec1a698b64048ecc7386
description: Developer documentation for Tableau Studio
---
# Release Notes

  

#### On This Page

## November 2026 (2026.3.1) — Tableau Studio general availability

Tableau Studio is the evolution of Tableau Desktop, bringing it into the age of agents and AI. All classic Tableau Desktop authoring features remain fully available and supported, alongside a new set of natural-language, agent, and API capabilities. This release introduces the components below.

- ADD **Tableau Agent**: A Claude-optimized chat and configuration experience built into Tableau Studio, backed by an infrastructure that monitors and orchestrates [Tableau MCP![(opens in new window)](https://help.tableau.com/current/api/studio-dev-guide/en-us/assets/external-link.svg)](https://tableau.github.io/tableau-mcp/docs/intro) and the External Client API. It provides guardrails, self-correction, and real-time awareness of the formatting, configuration, and data of the Tableau project you have in focus. See [Tableau Studio Basics](https://help.tableau.com/current/api/studio-dev-guide/en-us/tableau-studio-basics.html#tableau-agent-harness-and-guardrails).
- ADD **Customization**: Tailor Tableau Studio to your standards by customizing skills and expertise, creating your own skills, and starting from authoring templates. See [Customize Tableau Studio Skills](https://help.tableau.com/current/api/studio-dev-guide/en-us/customize-tableau-agent.html).

**Related:**

- UPDATE **Authoring reasoning and tools in Tableau MCP**: [Tableau MCP![(opens in new window)](https://help.tableau.com/current/api/studio-dev-guide/en-us/assets/external-link.svg)](https://tableau.github.io/tableau-mcp/docs/intro) turns your natural-language prompts into authoring actions, adding Tableau viz authoring skills, deep functional and procedural knowledge, and data visualization best practices, plus new tools that drive authoring actions. See [References and Guides](https://help.tableau.com/current/api/studio-dev-guide/en-us/references-and-guides.html#tableau-mcp).
- ADD **External Client API**: A native API that gives your agent or scripts programmatic access to the Tableau Desktop capabilities in Tableau Studio, enabling repeatable, scripted authoring. See [Use Tableau Studio Headless](https://help.tableau.com/current/api/studio-dev-guide/en-us/use-tableau-studio-headless.html#call-tableau-desktops-external-client-api-directly).
- ADD **Headless authoring with your own agent**: Connect directly to Tableau MCP from the agent of your choice to author without the Tableau Agent harness. See [Use Tableau Studio Headless](https://help.tableau.com/current/api/studio-dev-guide/en-us/use-tableau-studio-headless.html#author-using-tableau-mcp-without-tableau-desktop).
- ADD **Open source skills and expertise**: Learn about the skills and expertise that the Tableau Studio agent uses, download them for customization, and contribute to the catalog. See [Tableau AI Utilities](https://github.com/tableau/tableau-ai-utilities/).