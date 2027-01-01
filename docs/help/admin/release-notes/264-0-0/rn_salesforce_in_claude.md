---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 141eed9fe94410d2e98af7228d81077e30e2073aa9f9ccc9e9e4e0aa59108b37
title: Access Salesforce Context Without Leaving Claude (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_salesforce_in_claude.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_salesforce_in_claude.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3736db7a87ecdf152672f7eb58a5619eb3ba8f8375ab09240e40778023c94c0b
description: Get deal health, pipeline risk, and account context surfaced directly in your Claude conversation, backed by your org's live Salesforce data. A secure Salesforce MCP (Model Context Protocol) connection and pre-built skills put these insights a request away, so there's no separate integration to build. This beta is read only at launch. Claude surfaces Salesforce data and insights.
products:
  - Cross Cloud
release: "264"
---
# Access Salesforce Context Without Leaving Claude (Beta)

Get deal health, pipeline risk, and account context surfaced directly in your Claude conversation, backed by your org's live Salesforce data. A secure Salesforce MCP (Model Context Protocol) connection and pre-built skills put these insights a request away, so there's no separate integration to build. This beta is read only at launch. Claude surfaces Salesforce data and insights.

**Where:** This change applies to Salesforce data accessed through Claude from Lightning Experience, Salesforce Classic, and the Salesforce mobile app, in Enterprise, Performance, Unlimited, and Developer editions. Requires Claude Enterprise.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note Salesforce in Claude is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

**When:** This functionality begins rolling out on September 15, 2026.

**Why:** Salesforce in Claude changes where and how reps get sales work done.

- Instead of pulling reports or switching to Salesforce, reps check deal health, pipeline risk, and account context without leaving their Claude conversations.
- Deal signals, including slipping dates, new risks, and conversations gone quiet, surface automatically. No need to wait for a rep to notice or a manager to ask in a pipeline review.
- Pre-built skills, slash-command prompts that automatically pull the right data and take the right action, cover pipeline briefings, deal signals, account management, prospecting, meeting prep, and more, and work out of the box with no setup required.
- Admins connect and authenticate Salesforce once; existing profile-based permissions carry over unchanged, so there's no separate access system to build or audit.
- Because the integration and skills are pre-built and maintained on Salesforce's side, customers don't need to assemble, test, or maintain a custom build themselves.

**How:** The Salesforce in Claude beta is no longer taking new customers while we prepare for general availability. Customers that have already set up Salesforce in Claude can continue using it as usual.

Each user connects their own account by typing /mcp in Claude, selecting the Salesforce connector, and signing in with their Salesforce credentials.

#### See Also

- [_Developer Guide:_ Salesforce MCP Server (Beta)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html)
- [_Salesforce Help:_ Use Salesforce in Claude](https://help.salesforce.com/s/articleView?id=platform.what_is_salesforce_in_claude.htm&type=5&language=en_US)
- [_Salesforce Help:_ About Claudeforce](https://help.salesforce.com/s/articleView?id=platform.what_is_claudeforce.htm&type=5&language=en_US)
- [_Salesforce Help:_ Register Claude in the Headless Toolkit App](https://help.salesforce.com/s/articleView?id=platform.connect_claude_to_salesforce_mcp.htm&type=5&language=en_US)
- [_Salesforce Help:_ How Skills Work in Salesforce in Claude](https://help.salesforce.com/s/articleView?id=platform.how_skills_work.htm&type=5&language=en_US)