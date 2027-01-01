---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5b15e6bcb12ea0794a7e186ad76eb895ec00fcf540051247b29f25bc7119ad99
title: Build a Multi-Campus Institutional Hierarchy with AI Tools
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_edu_build_multi_campus_hierarchy.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_edu_build_multi_campus_hierarchy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90b950ba1f8b779927160f7488dba6bc8bfcd4b1f825ecde429fddcec15b428a
description: Establish and maintain your multi-campus institutional hierarchy without hours of manual setup. Describe your campus structure to a coding agent, or point it to an existing spreadsheet, webpage, or text description. The coding agent builds the account hierarchy that represents your institution, including campuses, colleges, and departments, and lays a reliable foundation for enrollment, reporting, and role-based access.
products:
  - Cross Cloud
release: "264"
---
# Build a Multi-Campus Institutional Hierarchy with AI Tools

Establish and maintain your multi-campus institutional hierarchy without hours of manual setup. Describe your campus structure to a coding agent, or point it to an existing spreadsheet, webpage, or text description. The coding agent builds the account hierarchy that represents your institution, including campuses, colleges, and departments, and lays a reliable foundation for enrollment, reporting, and role-based access.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions where the Education Cloud license is enabled.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note Headless 360 MCP Server is a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this beta service is at the Customer's sole discretion.

**When:** This change is available starting September 2026.

**Who:** Users with the Education Cloud Full Access permission set can run setup skills through a coding agent, such as Agentforce Vibes or Claude Code, that's connected to the [Headless 360 MCP Server (Beta)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html).

**How:** You can use Agentforce Vibes or Claude Code to set up and configure your multi-campus institutional hierarchy. For Agentforce Vibes, no installation is required. Agentforce Vibes installs, enables, and updates AI Skills automatically. You can manage them from the Skills page, under Toolkit, in Agentforce Vibes. For Claude Code, install the [Salesforce Development plugin](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/overview.html), which provides Salesforce-specific skills and org context through hosted Model Context Protocol (MCP) servers.

First, connect to the Headless 360 MCP Server (Beta). Next, provide your campus structure to build your institutional hierarchy.

#### See Also

- [_Salesforce Help_: Salesforce Hosted MCP Servers (can be outdated or unavailable during release preview)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide)
- [_Salesforce Help_: Overview of the Salesforce Development Plugin (can be outdated or unavailable during release preview)](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/salesforce-development-overview.html)
- [_Salesforce Help_: Salesforce skills repository (can be outdated or unavailable during release preview)](https://github.com/forcedotcom/sf-skills/tree/main/skills)
- [_Salesforce Help_: Get Started with Agentforce Vibes (can be outdated or unavailable during release preview)](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-get-started.html)