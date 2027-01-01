---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca573f1d00158853e5d557b04ca0f7747771fff958bddcfe835ba5d4f104fdf3
title: Plan Your Academic Calendar with AI Tools
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_edu_plan_academic_calendar.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_edu_plan_academic_calendar.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 186cdaeb17541aa900251208ff315076d9360179a1ab5f9e33aa883d0a09c2b1
description: Define an academic calendar that keeps registration, enrollment, and student communications accurate without manual data entry. Provide your institution's key academic dates to a coding agent, or point it to CSV or PDF files, or a webpage. It validates your dates, identifies overlaps and conflicts, creates the academic year, term, and session records, and adds registration windows and deadlines.
products:
  - Cross Cloud
release: "264"
---
# Plan Your Academic Calendar with AI Tools

Define an academic calendar that keeps registration, enrollment, and student communications accurate without manual data entry. Provide your institution's key academic dates to a coding agent, or point it to CSV or PDF files, or a webpage. It validates your dates, identifies overlaps and conflicts, creates the academic year, term, and session records, and adds registration windows and deadlines.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions where the Education Cloud license is enabled.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note Headless 360 MCP Server is a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this beta service is at the Customer's sole discretion.

**When:** This change is available starting September 2026.

**Who:** Users with the Education Cloud Full Access permission set can run setup skills through a coding agent, such as Agentforce Vibes or Claude Code, that's connected to the [Headless 360 MCP Server (Beta)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html).

**How:** You can use Agentforce Vibes or Claude Code to plan your academic calendar. For Agentforce Vibes, no installation is required. Agentforce Vibes installs, enables, and updates AI Skills automatically. You can manage them from the Skills page, under Toolkit, in Agentforce Vibes. For Claude Code, install the [Salesforce Development plugin](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/overview.html), which provides Salesforce-specific skills and org context through hosted Model Context Protocol (MCP) servers.

First, connect to the Headless 360 MCP Server (Beta). Next, provide your key dates to configure your academic calendar.

#### See Also

- [_Salesforce Help_: Model Your Academic Calendar (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=sfdo.ec_model_your_academic_calendar.htm&language=en_US)
- [_Salesforce Help_: Salesforce Hosted MCP Servers (can be outdated or unavailable during release preview)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide)
- [_Salesforce Help_: Overview of the Salesforce Development Plugin (can be outdated or unavailable during release preview)](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/salesforce-development-overview.html)
- [_Salesforce Help_: Salesforce skills repository (can be outdated or unavailable during release preview)](https://github.com/forcedotcom/sf-skills/tree/main/skills)
- [_Salesforce Help_: Get Started with Agentforce Vibes (can be outdated or unavailable during release preview)](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-get-started.html)