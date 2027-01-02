---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 97c348871925aa7c0dc1464850d085d9a30a946c033c730299510353382ecdab
title: Tableau Studio Developer Guide
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/studio-dev-guide/index.md
canonical_url: https://help.tableau.com/current/api/studio-dev-guide/en-us/index.html
source_site: help.tableau.com
content_type: documentation
content_hash: 36b9059b5bdcb89c80d62015b45e9f17a2786d63941a5df5022284885dd107a7
description: Developer documentation for Tableau Studio
---
# Tableau Studio Developer Guide

  

New to Tableau Studio?

**[Read the basics](https://help.tableau.com/current/api/studio-dev-guide/en-us/tableau-studio-basics.html)**

Automating workflows?

Check out  
**[Use Tableau Studio Headless](https://help.tableau.com/current/api/studio-dev-guide/en-us/use-tableau-studio-headless.html)**

Customizing your authoring?

See  
**[Customize Tableau Studio Skills](https://help.tableau.com/current/api/studio-dev-guide/en-us/customize-tableau-agent.html)**

## Overview

Tableau Studio is a Tableau Desktop feature that enables you to use natural language, direct API calls, and enhanced Tableau MCP capabilities to query, create, and refine your Tableau viz or extension. For a more detailed look, see [Tableau Studio Basics](https://help.tableau.com/current/api/studio-dev-guide/en-us/tableau-studio-basics.html).

**What the Tableau Studio release delivers:**

### Agent-based Tableau authoring

The Tableau Studio release elements described below are architected to give flexibility to match the designs and workflow you need. Work in The Tableau Agent chat interface in Tableau Desktop, using the AI tool of your choice, or scripted API calls.

- **In Tableau Studio:** [Use natural language in Tableau Agent](https://help.tableau.com/current/api/studio-dev-guide/en-us/tableau-studio-basics.html#tableau-authoring-with-tableau-agent-in-tableau-studio)
- **Headless with Tableau MCP:** [Use natural language in the agent of your choice](https://help.tableau.com/current/api/studio-dev-guide/en-us/use-tableau-studio-headless.html#author-using-tableau-mcp-without-tableau-desktop)
- **Headless With External Client API:** [Directly call the External Client API to create and modify your viz](https://help.tableau.com/current/api/studio-dev-guide/en-us/use-tableau-studio-headless.html#call-tableau-desktops-external-client-api-directly)
- **Add and customize skills** [Find, customize, or create AI tools to meet your style and needs](https://help.tableau.com/current/api/studio-dev-guide/en-us/customize-tableau-agent.html)

[What is Tableau headless?](https://help.tableau.com/current/api/studio-dev-guide/en-us/tableau-studio-basics.html#headless-tableau-authoring)

### Tableau MCP authoring expertise, reasoning, and tools

With the Tableau Studio release, **[Tableau MCP![(opens in new window)](https://help.tableau.com/current/api/studio-dev-guide/en-us/assets/external-link.svg)](https://tableau.github.io/tableau-mcp/docs/intro)** turns your natural language prompt into authoring actions. These updates fall into three areas:

**[Authoring reasoning![(opens in new window)](https://help.tableau.com/current/api/studio-dev-guide/en-us/assets/external-link.svg)](https://tableau.github.io/tableau-mcp/docs/tableau-authoring)** added to the MCP routes your natural language prompt to the quickest, most appropriate, and most token-efficient course of authoring action. Many of the most common tasks are done by the MCP with tool calls that have no token cost.

**[Skills](https://github.com/tableau/tableau-ai-utilities/)** are available through the Tableau Studio agent and as an open source resource for headless Tableau authoring. This body of agent-optimized knowledge covers viz and extension authoring across 40+ skills, giving the agent deep functional and procedural guidance plus data visualization best practices. It shapes how the agent thinks across every task in its repertoire.

**[Authoring Tools![(opens in new window)](https://help.tableau.com/current/api/studio-dev-guide/en-us/assets/external-link.svg)](https://tableau.github.io/tableau-mcp/docs/category/desktop-tools)** can drive Tableau Studio’s authoring actions to enact the outcome of the expertise reasoning.

### Tableau Desktop native REST API

The [External Client API![(opens in new window)](https://help.tableau.com/current/api/studio-dev-guide/en-us/assets/external-link.svg)](https://help.tableau.com/current/api/studio-api-ref/en-us/index.html) gives your agent or script programmatic access to the Tableau Desktop capabilities in Tableau Studio.

### Tableau Desktop Agent MCP Harness

The **[Tableau Agent](https://help.tableau.com/current/api/studio-dev-guide/en-us/tableau-studio-basics.html#tableau-agent-harness-and-guardrails)** chat and configuration UI in Tableau Studio is Claude-optimized and backed by an infrastructure that proactively monitors and orchestrates the MCP and API. It provides detailed and intelligent guardrails and self-correction for accuracy and lowered token cost. It has real-time awareness of the formatting, configuration, and data of the Tableau project you have in focus.

### New Extensions API Features

Tableau Studio is  made possible with new elements of the Extensions API:

**[Data Apps](https://tableau.github.io/extensions-api/docs/dataapps/trex_dataapp_overview)** are new way to present and craft custom visual storytelling. Enabled as extensions in a workbook, data apps are able to call the Tableau REST API to bring in data via published data sources and other views.

**[Workspace extensions](https://help.tableau.com/current/pro/desktop/en-us/tableau-studio-workspace-extensions.htm)** enable developers to extend and customize Tableau at the application-level.  Where viz extensions, dashboard extensions, and data apps extend workbooks, workspace extensions enable developers to integrate custom tools into the Tableau UI that can span across workbook sessions.  You can add toolbar buttons and menu items that persist in the UI that open your extension web app in a panel within Tableau Desktop  alongside Tableau Studio.

**Embedded extensions** are a new form that bundle your extension’s web resources and enables your web app to be hosted on Tableau. They are packaged in a new .tpkg file or within the .twbx format that can be easily shared or published. An embedded extension enables workbook-specific web apps to be coupled with their workbook and lets you avoid setting up external hosting for the web app. Any form of extension or data app can have web its resources embedded or externally hosted, depending on your governance and distribution needs.