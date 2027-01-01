---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4eeaa03fd5eb5253526fa066662177fe21a4fc2e44fb787aaf05a17f5ab92785
title: Security, Permissions, and Data Handling for Salesforce in ChatGPT (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/chatgpt_security.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.chatgpt_security.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d71121d84df38068939047e7e3c7a5fed0afd445948eb3c72aa06708ccb8095
description: Salesforce in ChatGPT uses the same permission model as the rest of Salesforce. ChatGPT sees only the data that each user has access to. Your company's contract with OpenAI governs how the data is handled after it leaves Salesforce.
products:
  - Platform
release: "264"
---
# Security, Permissions, and Data Handling for Salesforce in ChatGPT (Beta)

Salesforce in ChatGPT uses the same permission model as the rest of Salesforce. ChatGPT sees only the data that each user has access to. Your company's contract with OpenAI governs how the data is handled after it leaves Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience, Salesforce Classic, and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires ChatGPT Business or ChatGPT Enterprise</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Salesforce in ChatGPT is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

- **Salesforce permissions apply**: Each user logs in with their own Salesforce credentials. Their profile, permission sets, sharing rules, and field-level security apply to every request.
- **A permission set is required**: Only users with the Salesforce in ChatGPT User permission set can connect.
- **Record creation and updates are off by default**: A ChatGPT workspace admin must allow the Salesforce write tools in ChatGPT. With the recommended Needs approval setting, ChatGPT asks users to confirm each change before it's saved. See [Turn On Record Creation and Updates for Salesforce in ChatGPT (Beta)](https://help.salesforce.com/s/articleView?id=platform.chatgpt_write_setup.htm&release=264.0.0&type=5 "Control whether your users can create and update Salesforce records from ChatGPT. Record creation and updates are off by default. In ChatGPT, grant access to Salesforce write tools and select whether ChatGPT asks users to confirm each change before saving.").
- **Skills can't delete records**: To delete records, do it in Salesforce. The one exception is the Revenue Cloud skill Manage Quotes, which can remove lines from a quote.
- **Only Business and Enterprise workspaces are supported**: You can't install Salesforce in ChatGPT on personal ChatGPT accounts.
- **Your agreement with OpenAI governs your data**: After your data reaches OpenAI through the MCP connection, your company's agreement with OpenAI, not Salesforce, governs how it's handled. Confirm data-handling terms directly with OpenAI.
- **You can limit or turn off access at any time**:
    - **For one user**: Remove the Salesforce in ChatGPT User permission set.
    - **For everyone**: Turn off Salesforce in ChatGPT in Salesforce Go.
    - **For record creation and updates only**: Set the dispatch tool to Deny in ChatGPT. Users can still read Salesforce data.

#### See Also

- [How Skills Work in Salesforce in ChatGPT (Beta)](https://help.salesforce.com/s/articleView?id=platform.chatgpt_how_skills_work.htm&release=264.0.0&type=5 "Skills are built-in instructions that tell ChatGPT what Salesforce data to access and what to do with it. Ask in your own words, and ChatGPT picks the right skill.")