---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b18054b402bc879122aef5d6a84d66683a2c0c478b31d18ed5f3a4cb3dca35ca
title: Access Salesforce Data and Skills Without Leaving ChatGPT (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_aif_chatgpt_partnership.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_aif_chatgpt_partnership.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e575bd444d23675cc50359db9798c2e254f010d3ebc7dd186d8652e3cbd47526
description: Your sales, marketing, and revenue teams can now work with live Salesforce data in ChatGPT. Salesforce in ChatGPT connects through a secure Salesforce MCP (Model Context Protocol) server and includes pre-built skills, so there's no integration to build. It replaces the Agentforce Sales App for ChatGPT.
products:
  - Cross Cloud
release: "264"
---
# Access Salesforce Data and Skills Without Leaving ChatGPT (Beta)

Your sales, marketing, and revenue teams can now work with live Salesforce data in ChatGPT. Salesforce in ChatGPT connects through a secure Salesforce MCP (Model Context Protocol) server and includes pre-built skills, so there's no integration to build. It replaces the Agentforce Sales App for ChatGPT.

**Where:** This change applies to Salesforce data accessed through ChatGPT from Lightning Experience, Salesforce Classic, and the Salesforce mobile app, in Enterprise, Performance, Unlimited, and Developer editions. It requires ChatGPT Business or ChatGPT Enterprise.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note Salesforce in ChatGPT is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

**When:** This functionality begins rolling out on December 2, 2026.

**Why:** Salesforce in ChatGPT changes where and how your teams get their work done.

- Instead of pulling reports or switching to Salesforce, users get account context, deal health, and campaign and revenue details without leaving their ChatGPT conversations.
- Pre-built skills pull the right data and take the right action, and they work out of the box.
    - **Sales**: Prep for calls, review deals and pipeline, and check your records for missing updates.
    - **Marketing**: Turn campaign objectives and customer insights into briefs, and refine messaging for review. Requires Marketing Cloud Next.
    - **Revenue**: Keep your product catalog current, build and edit quotes, keep approvals moving, turn approved quotes into activated orders, and manage what customers own. Requires the Revenue Cloud Advanced license.
- After an admin turns it on, users can create and update records from ChatGPT. The same validation rules as Lightning Experience apply, and ChatGPT can ask users to confirm each change.
- Each user signs in with their own Salesforce credentials, and their existing permissions carry over unchanged, so there's no separate access system to build or audit.
- Salesforce builds and maintains the integration and skills, so you don't need to assemble, test, or maintain a custom build.

**How:** An admin turns on Salesforce in ChatGPT (Beta) in Salesforce Go. Salesforce Go activates the Salesforce MCP server and creates the permission set and the external client app that connect ChatGPT to your org. The admin then assigns the Salesforce in ChatGPT User permission set to the users who need access. In ChatGPT, a workspace admin turns on the Salesforce plugin and chooses which workspace members can use it. To let users create and update records, the workspace admin also allows the Salesforce write tools and sets the dispatch tool to **Needs approval** (recommended) or **Always allowed**.

Each user connects by signing in with their Salesforce credentials in ChatGPT.

If you already use the Agentforce Sales App for ChatGPT, complete the new Salesforce in ChatGPT (Beta) page in Salesforce Go and assign the Salesforce in ChatGPT User permission set to your users.

#### See Also

- [_Salesforce Help_: About ChatGPTforce](https://help.salesforce.com/s/articleView?id=platform.chatgpt_about.htm&type=5&language=en_US)
- [_Salesforce Help_: Set Up Salesforce in ChatGPT (Beta)](https://help.salesforce.com/s/articleView?id=platform.chatgpt_setup.htm&type=5&language=en_US)
- [_Salesforce Help_: Use Salesforce in ChatGPT (Beta)](https://help.salesforce.com/s/articleView?id=platform.chatgpt_use.htm&type=5&language=en_US)
- [_Salesforce Help_: Product Areas in Salesforce in ChatGPT (Beta)](https://help.salesforce.com/s/articleView?id=platform.chatgpt_product_areas.htm&type=5&language=en_US)
- [_Salesforce Help_: Turn On Record Creation and Updates for Salesforce in ChatGPT (Beta)](https://help.salesforce.com/s/articleView?id=platform.chatgpt_write_setup.htm&type=5&language=en_US)