---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a2555ca3952e58ae06b88949ba9d281e0dad27462a38bc2548ef4aa2c6db282d
title: Set Up and Verify Rebate Management with a Coding Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_mfg_rebate_management_coding_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_mfg_rebate_management_coding_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e104df7734944430e13b2892762f0b900636543d7a9b70db2ad272acd05a4457
description: Configure rebate management by describing the goal to a coding agent instead of configuring each step in Setup. The assistant enables rebates and data pipelines, assigns the rebate management admin and user permission sets, clones the Aggregate by Product and Member data pipeline, and creates sample program data for accounts, a rebate program with types, benefits, tiers, and members, and transaction journals. It then runs the calculation and payout and verifies the amounts against expected results, so you can confirm that accruals and payouts calculate correctly before you define production programs.
products:
  - Cross Cloud
release: "264"
---
# Set Up and Verify Rebate Management with a Coding Agent

Configure rebate management by describing the goal to a coding agent instead of configuring each step in Setup. The assistant enables rebates and data pipelines, assigns the rebate management admin and user permission sets, clones the Aggregate by Product and Member data pipeline, and creates sample program data for accounts, a rebate program with types, benefits, tiers, and members, and transaction journals. It then runs the calculation and payout and verifies the amounts against expected results, so you can confirm that accruals and payouts calculate correctly before you define production programs.

**Where:** This change applies to Manufacturing Cloud. The skill runs from an AI coding assistant, such as Claude Code or Agentforce Vibes, that connects to your org through the Salesforce Hosted MCP Server. For Salesforce Hosted MCP Server usage, see [http://sfdc.co/usage\_headless](http://sfdc.co/usage_headless).

**Who:** Salesforce admins who set up rebate programs for distributor or dealer partners. The assistant asks which user receives the rebate management admin and user permission sets.

**How:** From an AI coding assistant connected to your org through the Salesforce Hosted MCP Server, ask to set up rebate management for your partners. For example: "Set up rebate management for two distributors." The assistant lists the work, enables the settings, assigns permissions, clones the Aggregate by Product and Member data pipeline, creates the sample program data for you to confirm, and verifies the calculated amounts. Use the results to confirm your setup, then define your production programs.