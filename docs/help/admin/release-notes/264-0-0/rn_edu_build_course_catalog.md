---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 04ae2979c165f9570db7db0174db01c38a7b2b46a2f3634ce546046c4bd6f9a6
title: Build Your Course Catalog with AI Tools
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_edu_build_course_catalog.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_edu_build_course_catalog.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e9785fbcc6fe65ea0bd8b35d84dba13726938707b70c43e6f5eb0b3b0c6edd8
description: Give a coding agent your existing course data, such as CSV or PDF files, or a catalog webpage. Replace hours of manual data entry with a standardized and consistent process so that students and advisors access an accurate catalog. The coding agent creates course records, including linked lecture and lab courses, and links each course to its provider, such as the college or department that offers it.
products:
  - Cross Cloud
release: "264"
---
# Build Your Course Catalog with AI Tools

Give a coding agent your existing course data, such as CSV or PDF files, or a catalog webpage. Replace hours of manual data entry with a standardized and consistent process so that students and advisors access an accurate catalog. The coding agent creates course records, including linked lecture and lab courses, and links each course to its provider, such as the college or department that offers it.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions where the Education Cloud license is enabled.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note Headless 360 MCP Server is a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this beta service is at the Customer's sole discretion.

**When:** This change is available starting September 2026.

**Who:** Users with the Education Cloud Full Access permission set can run setup skills through a coding agent, such as Agentforce Vibes or Claude Code, that's connected to the [Headless 360 MCP Server (Beta)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html).

**How:** You can use Agentforce Vibes or Claude Code to build your course catalog. For Agentforce Vibes, no installation is required. Agentforce Vibes installs, enables, and updates AI Skills automatically. You can manage them from the Skills page, under Toolkit, in Agentforce Vibes. For Claude Code, install the [Salesforce Development plugin](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/overview.html), which provides Salesforce-specific skills and org context through hosted Model Context Protocol (MCP) servers.

First, connect to the Headless 360 MCP Server (Beta). Next, provide your course data to build your catalog. The coding agent creates course records. You set up learning programs and prerequisites separately.

#### See Also

- [_Salesforce Help_: Model Courses and Curricula (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=sfdo.ec_model_courses_and_curricula.htm&language=en_US)
- [_Salesforce Help_: Salesforce Hosted MCP Servers (can be outdated or unavailable during release preview)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide)
- [_Salesforce Help_: Overview of the Salesforce Development Plugin (can be outdated or unavailable during release preview)](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/salesforce-development-overview.html)
- [_Salesforce Help_: Salesforce skills repository (can be outdated or unavailable during release preview)](https://github.com/forcedotcom/sf-skills/tree/main/skills)
- [_Salesforce Help_: Get Started with Agentforce Vibes (can be outdated or unavailable during release preview)](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-get-started.html)