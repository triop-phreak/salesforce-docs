---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2075c7d45ec2960a62959c088319716280773b442b4c99cd9add23efcc73c759
title: Turn On and Configure Fundraising with Agents
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_fundraising_agentic_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_fundraising_agentic_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1bcbf9aa89bcbaff2f46a7f3f0aca8905999f4c75a2be0cecddc7def996fda05
description: "Admins and implementation partners can ask an AI agent to turn on Fundraising, assign permission sets, create a default gift designation, and turn on related features. The agent also offers to set up these optional enhanced features: interest tags, interaction summaries, record alerts, life events, and timeline. Work from the command line or another agent channel. Previously, these tasks required working through multiple pages in Setup."
products:
  - Cross Cloud
release: "264"
---
# Turn On and Configure Fundraising with Agents

Admins and implementation partners can ask an AI agent to turn on Fundraising, assign permission sets, create a default gift designation, and turn on related features. The agent also offers to set up these optional enhanced features: interest tags, interaction summaries, record alerts, life events, and timeline. Work from the command line or another agent channel. Previously, these tasks required working through multiple pages in Setup.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, Developer, and Agentforce 1 Nonprofit editions where Fundraising is available.

**When:** The Fundraising setup skill is available in the [Headless 360 MCP Server (Beta)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html) beginning the week of October 19, 2026.

**Who:** Admins and implementation partners with an Admin profile and an edition that includes a Fundraising license can turn on and configure Fundraising.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note An agent acts with the permissions of the authenticated user and can't exceed them.

**How:** You can use Agentforce Vibes, Claude Code, or another connected agent to set up Fundraising with the nonprofit-fundraising-configure agent skill. For Agentforce Vibes, no installation is necessary. Agentforce Vibes installs, enables, and updates AI skills automatically. You can manage them from the Skills page, under Toolkit, in Agentforce Vibes. For Claude Code with Salesforce CLI, install the [Salesforce Development plugin](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/overview.html), which provides Salesforce-specific skills and org context through hosted Model Context Protocol (MCP) servers.

First, connect to the [Headless 360 MCP Server (Beta)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html). Then, ask the agent to set up Fundraising. For example, ask the agent to:

- Set up Fundraising for my org
- Turn on Fundraising and create a default gift designation
- Assign Fundraising permission sets to my users

The agent checks for a Fundraising license and if Person Accounts is on. Then it provides a plan that includes turning on Person Accounts and Fundraising, if applicable. The agent asks for your confirmation before it turns on Person Accounts and Fundraising, then it assigns permissions, or changes settings. After you turn on Fundraising or Person Accounts, you can't turn them off.

#### See Also

- [_Salesforce Help_: Use AI Tools for Fundraising (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=sfdo.fundraising_ai_tools.htm&language=en_US)