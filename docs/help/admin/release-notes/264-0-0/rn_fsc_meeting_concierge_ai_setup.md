---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f633b5fc68406500432c58b56cc49f0ee05867403afa47a22ce5e651834a5f11
title: Set Up Meeting Concierge with an AI Assistant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_fsc_meeting_concierge_ai_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_fsc_meeting_concierge_ai_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b2ee925b73b2abc732a127108d266f8869aa43fc6364af6701850f30ef1cd7d0
description: Use an AI-assisted workflow in a supported coding environment to set up Meeting Concierge end-to-end in an existing Financial Services org, without navigating multiple setup pages or relying on specialized setup knowledge.
products:
  - Cross Cloud
release: "264"
---
# Set Up Meeting Concierge with an AI Assistant

Use an AI-assisted workflow in a supported coding environment to set up Meeting Concierge end-to-end in an existing Financial Services org, without navigating multiple setup pages or relying on specialized setup knowledge.

**Where:** This change applies to Lightning Experience in Unlimited and Agentforce editions with Agentforce Financial Services.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note Headless 360 MCP Server is a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this beta service is at the Customer's sole discretion.

**Why:** Meeting Concierge setup is a high-effort, high-risk undertaking for teams without deep platform knowledge. Errors or delays push back the AI-assisted meeting experience that advisors depend on to prepare for, run, and follow up on client reviews. The AI-assisted workflow removes that barrier so firms can deploy faster and with more confidence.

**How:** First, install, activate, and connect to the [Headless 360 MCP server](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html). If using Claude Code, also install the [Claude Code Plugin](https://help.salesforce.com/s/articleView?id=release-notes.rn_headless360_cc_plugin.htm&language=en_US&release=264&type=5). All of the skills are available to you through the MCP server. Next, in a supported AI coding environment, run the Meeting Concierge setup skill and describe your meeting playbook. Review the generated playbook configuration, make any necessary adjustments, and apply the definition to your org.

#### See Also

- [_Salesforce Help_: Salesforce Hosted MCP Server](http://sfdc.co/usage_headless)
- [Build Salesforce Apps Faster with the Claude Code Plugin](https://help.salesforce.com/s/articleView?id=release-notes.rn_headless360_cc_plugin.htm&release=264&type=5&language=en_US)