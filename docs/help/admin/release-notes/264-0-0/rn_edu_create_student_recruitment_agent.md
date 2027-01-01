---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1b96f65799515d3372dc71a2cc3d9d1c267c1ce6574261770c4956276cfde681
title: Create a Student Recruitment Agent with AI Tools
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_edu_create_student_recruitment_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_edu_create_student_recruitment_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b4cc29fae250049d1c1842a0b1a4c26ec9bed122cc2ca413b4ca6f9de9b15bee
description: Offer your recruitment teams an Agentforce agent that answers prospective students' admissions questions, captures inquiries, and registers them for campus tours and events. Describe your recruitment process to a coding agent. The coding agent turns on the required platform features, configures the permissions and Data 360 grounding, and creates the Student Recruitment Agent in draft for you to customize and deploy.
products:
  - Cross Cloud
release: "264"
---
# Create a Student Recruitment Agent with AI Tools

Offer your recruitment teams an Agentforce agent that answers prospective students' admissions questions, captures inquiries, and registers them for campus tours and events. Describe your recruitment process to a coding agent. The coding agent turns on the required platform features, configures the permissions and Data 360 grounding, and creates the Student Recruitment Agent in draft for you to customize and deploy.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions where these licenses and add-ons are enabled.

- Education Cloud
- Einstein for Education Cloud
- Data 360
- Applicable Agentforce add-on licenses

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note Headless 360 MCP Server is a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this beta service is at the Customer's sole discretion.

**When:** This change is available starting September 2026.

**Who:** Users with the Education Cloud Full Access permission set can run setup skills through a coding agent, such as Agentforce Vibes or Claude Code, that's connected to the [Headless 360 MCP Server (Beta)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html).

**How:** You can use Agentforce Vibes or Claude Code to create a Student Recruitment Agent. For Agentforce Vibes, no installation is required. Agentforce Vibes installs, enables, and updates AI Skills automatically. You can manage them from the Skills page, under Toolkit, in Agentforce Vibes. For Claude Code, install the [Salesforce Development plugin](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/overview.html), which provides Salesforce-specific skills and org context through hosted Model Context Protocol (MCP) servers.

First, connect to the Headless 360 MCP Server (Beta). Next, describe your recruitment process. The coding agent creates the Student Recruitment Agent in draft, and you configure and deploy it.

#### See Also

- [_Salesforce Help_: Student Recruitment Agent for Education Cloud (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=sfdo.ec_agent_student_recruitment_agent.htm&language=en_US)
- [_Salesforce Help_: Salesforce Hosted MCP Servers (can be outdated or unavailable during release preview)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide)
- [_Salesforce Help_: Overview of the Salesforce Development Plugin (can be outdated or unavailable during release preview)](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/salesforce-development-overview.html)
- [_Salesforce Help_: Salesforce skills repository (can be outdated or unavailable during release preview)](https://github.com/forcedotcom/sf-skills/tree/main/skills)
- [_Salesforce Help_: Get Started with Agentforce Vibes (can be outdated or unavailable during release preview)](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-get-started.html)