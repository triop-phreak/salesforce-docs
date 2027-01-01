---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c664b068daad4ef257aa4796a8558fe1051db4ebb81a8f5758bdfc259153ac3
title: How Skills Work in Salesforce in Claude
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/how_skills_work.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.how_skills_work.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab72f8ecd0d6ff11f45f83fbbbe7b64cf0b653cc4f3fa282dc5b59252a5b2e33
description: Learn how skills automatically match your requests to the right action in Salesforce in Claude.
products:
  - Platform
release: "264"
---
# How Skills Work in Salesforce in Claude

Learn how skills automatically match your requests to the right action in Salesforce in Claude.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience, Salesforce Classic, and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires Claude Team or Claude Enterprise</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Use of Salesforce in Claude is subject to the Order Form Supplement for AIforce Software at [https://www.salesforce.com/company/legal/](https://www.salesforce.com/company/legal/).

Skills are pre-built prompts that specify exactly what data to pull and what action to take. Claude automatically matches requests to the right skill, so you don't need to know a skill's name or invoke it directly. For example, asking "Prep me for my Acme call tomorrow" triggers See Account Context. You can also invoke a specific skill directly by using "/" followed by the skill ID.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Your admin decides whether Salesforce in Claude can create and update records in your org. If it's set to read only, skills can read your data but can't change it. Otherwise, some skills can also create and update records, and depending on your admin's settings, Claude asks for your approval before each change. Skills that can change records are marked with an asterisk in the skills reference for your product area. See [Product Areas in Salesforce in Claude](https://help.salesforce.com/s/articleView?id=platform.claude_product_areas.htm&release=264.0.0&type=5 "Salesforce in Claude includes skills for sales, revenue, marketing, and commerce work. Explore what you can do in each product area."). For supported objects and validation, see [How Record Creation and Updates Work in Salesforce in Claude](https://help.salesforce.com/s/articleView?id=platform.salesforce_in_claude_record_crud.htm&release=264.0.0&type=5 "Learn how record creation, editing, permissions, and validation rules function when managing records in Salesforce in Claude.").

Some skills can send their results to Agentforce Grid, a spreadsheet-like view in Salesforce. When a skill offers this option, Claude creates the grid in Salesforce for you. In the grid, you can explore and edit the records, enrich them with AI, and take bulk actions, such as updating records and sending emails. The grid is saved in Salesforce, so you can come back to it anytime. See [Agentforce Grid](https://help.salesforce.com/s/articleView?id=ai.agentforce_grid.htm&type=5&language=en_US).

Haven't set up your workspace yet? See [Configure Your Workspace in Salesforce in Claude](https://help.salesforce.com/s/articleView?id=platform.configure_salesforce_in_claude.htm&release=264.0.0&type=5 "Set up your workspace in Salesforce in Claude by running the Configure skill. Claude learns your role and what you're working on in Salesforce, so it's ready to help from the start.").

#### See Also

- [Security, Permissions, and Data Handling for Salesforce in Claude](https://help.salesforce.com/s/articleView?id=platform.security_permissions_and_data_handling.htm&release=264.0.0&type=5 "Access control isn't a separate layer bolted on top of Salesforce in Claude. It's the same permission model Salesforce uses. Claude sees only what a given user is authorized to see, and uses only the records and fields that the user can access in Salesforce. Your existing profiles, permission sets, and sharing rules continue to apply.")
- [Set Tool Restrictions for Salesforce in Claude](https://help.salesforce.com/s/articleView?id=platform.set_tool_restrictions.htm&release=264.0.0&type=5 "Decide whether your users can create and update Salesforce records from Claude, or only view them. Set these limits with tool restrictions on the Salesforce connector that comes with the Salesforce plugin.")