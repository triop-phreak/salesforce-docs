---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e419f556bddf1639698e30b395c11b652930bcceda5cb77fdff9eb5730a1075
title: Set Up Automotive Sales Concierge with a Coding Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_auto_automotive_sales_concierge_coding_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_auto_automotive_sales_concierge_coding_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6bc6c229d4e14f3a5d0e5829dd7600e9f563f3581f86d3a752a13d1868b85820
description: Get the employee agent ready without walking through each Setup page. The assistant turns on the foundation features, creates and activates the Automotive Sales Concierge agent with its subagent and actions, so you can load data and run the DPE pipeline.
products:
  - Cross Cloud
release: "264"
---
# Set Up Automotive Sales Concierge with a Coding Agent

Get the employee agent ready without walking through each Setup page. The assistant turns on the foundation features, creates and activates the Automotive Sales Concierge agent with its subagent and actions, so you can load data and run the DPE pipeline.

**Where:** This change applies to Agentforce Automotive. The skill runs from an AI coding assistant, such as Claude Code or Agentforce Vibes, that connects to your org through the Salesforce Hosted MCP Server. For Salesforce Hosted MCP Server usage, see [http://sfdc.co/usage\_headless](http://sfdc.co/usage_headless).

**Who:** Salesforce admins with permissions to view Setup, customize the application, and manage flows. End-user flows for sales reps and customers are outside this setup.

**Why:**

Setting up Automotive Sales Concierge spans turning on the required features, activating the agent \[CONFIRM: source sentence is incomplete after “activating the agent”\]. The coding assistant coordinates those steps in one conversation, or you can describe a single job if the rest of the setup is already done:

- Enable the foundation features and assign the permission sets the agent needs, including criteria-based search, data pipelines, and partner lead management.
- Create and activate the Automotive Sales Concierge agent. The agent already includes the subagent and its actions.

Two manual Setup steps remain outside this conversation: in Setup, accept the Automotive Generative AI legal terms, \[CONFIRM: source reads “org preferences and turn on Automotive Agents”\] and enable Person Accounts in Account Settings so the DPE can clone. Once the search configuration is defined, search stays empty until you load vehicle data and run the DPE.

**How:** From an AI coding assistant connected to your org through the Salesforce Hosted MCP Server, ask to set up Automotive Sales Concierge. For example: “Set up Automotive Sales Concierge.” The assistant shows the plan, runs preflight checks, and completes feature activation, agent creation, and vehicle-search configuration, prompting you to confirm and to finish any UI-only steps. Then load your vehicle data and run the data pipeline so the agent returns live search results.