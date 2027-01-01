---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c81c0e7bddcc4493ffe472f29b8160109f5595612f7446ebac6f28fca02f4e32
title: Configure Your Agentforce Education Org with AI Tools
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_edu_configure_education_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_edu_configure_education_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e1a99d04e7a6b7881c2d26940b1856729fda981f33d3bb73888d5f7ec9d3ae4
description: Build a correctly configured Agentforce Education org from the start. Describe your institution's goals and priorities to a coding agent. It reads your org's current state and turns on the right Agentforce Education features across domains, such as Student Success, Recruitment and Admissions, and Academic Operations. This guided process reduces setup time and configuration errors.
products:
  - Cross Cloud
release: "264"
---
# Configure Your Agentforce Education Org with AI Tools

Build a correctly configured Agentforce Education org from the start. Describe your institution's goals and priorities to a coding agent. It reads your org's current state and turns on the right Agentforce Education features across domains, such as Student Success, Recruitment and Admissions, and Academic Operations. This guided process reduces setup time and configuration errors.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions where the Education Cloud license is enabled.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note Headless 360 MCP Server is a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this beta service is at the Customer's sole discretion.

**When:** This change is available starting September 2026.

**Who:** Users with the Education Cloud Full Access permission set can run setup skills through a coding agent, such as Agentforce Vibes or Claude Code, that's connected to the [Headless 360 MCP Server (Beta)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html).

**How:** You can use Agentforce Vibes or Claude Code to set up your Agentforce Education org. For Agentforce Vibes, no installation is required. Agentforce Vibes installs, enables, and updates AI Skills automatically. You can manage them from the Skills page, under Toolkit, in Agentforce Vibes. For Claude Code, install the [Salesforce Development plugin](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/overview.html), which provides Salesforce-specific skills and org context through hosted Model Context Protocol (MCP) servers.

First, connect to the Headless 360 MCP Server (Beta). Next, describe the org that you want to set up. The coding agent configures the baseline settings.

#### See Also

- [_Salesforce Help_: Set Up Education Cloud (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_education_cloud_2.htm&language=en_US)
- [_Salesforce Help_: Salesforce Hosted MCP Servers (can be outdated or unavailable during release preview)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide)
- [_Salesforce Help_: Overview of the Salesforce Development Plugin (can be outdated or unavailable during release preview)](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/salesforce-development-overview.html)
- [_Salesforce Help_: Salesforce skills repository (can be outdated or unavailable during release preview)](https://github.com/forcedotcom/sf-skills/tree/main/skills)
- [_Salesforce Help_: Get Started with Agentforce Vibes (can be outdated or unavailable during release preview)](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-get-started.html)