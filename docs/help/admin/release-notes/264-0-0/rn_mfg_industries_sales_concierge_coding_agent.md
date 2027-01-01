---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 412ffd4ac0f269145d2de1bb6baf445ed4b34f4f59b5297fc23336721edb401c
title: Set Up Industries Sales Concierge with a Coding Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_mfg_industries_sales_concierge_coding_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_mfg_industries_sales_concierge_coding_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c4a06efaf91390a96df97b12b49950858fbc6bc347695a10397112a7df18101
description: Get the employee agent ready without walking through each Setup page. The assistant turns on the foundation features, creates and activates the Industries Sales Concierge agent with its subagent and actions, so you can load data and run the DPE pipeline.
products:
  - Cross Cloud
release: "264"
---
# Set Up Industries Sales Concierge with a Coding Agent

Get the employee agent ready without walking through each Setup page. The assistant turns on the foundation features, creates and activates the Industries Sales Concierge agent with its subagent and actions, so you can load data and run the DPE pipeline.

**Where:** This change applies to Manufacturing Cloud. The skill runs from an AI coding assistant, such as Claude Code or Agentforce Vibes, that connects to your org through the Salesforce Hosted MCP Server. For Salesforce Hosted MCP Server usage, see [http://sfdc.co/usage\_headless](http://sfdc.co/usage_headless).

**Who:** Salesforce admins with permissions to view Setup, customize the application, and manage flows.

**Why:** Setting up Industries Sales Concierge spans several features, from enablement to the agent itself to the search grounding that makes its answers real. A single missed dependency leaves the agent returning nothing. A coding assistant coordinates those steps in one conversation, so search returns real results the first time.

**How:** From an AI coding assistant connected to your org through the Salesforce Hosted MCP Server, ask to set up Industries Sales Concierge. For example: "Set up an Industries Sales Concierge." The assistant shows the plan, runs preflight checks, and completes enablement, agent creation, and search grounding, prompting you to confirm and to finish any UI-only steps.