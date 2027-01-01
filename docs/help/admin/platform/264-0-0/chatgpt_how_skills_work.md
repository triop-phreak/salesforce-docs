---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 99c12ba7d96bfcb859d738de7723a204070880a07281b86e2a4280b9794f0d7b
title: How Skills Work in Salesforce in ChatGPT (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/chatgpt_how_skills_work.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.chatgpt_how_skills_work.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f3f8abe17f3a3ee913ba8e23b42899919fac39b3b649d952ed5216e924002a6
description: Skills are built-in instructions that tell ChatGPT what Salesforce data to access and what to do with it. Ask in your own words, and ChatGPT picks the right skill.
products:
  - Platform
release: "264"
---
# How Skills Work in Salesforce in ChatGPT (Beta)

Skills are built-in instructions that tell ChatGPT what Salesforce data to access and what to do with it. Ask in your own words, and ChatGPT picks the right skill.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience, Salesforce Classic, and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires ChatGPT Business or ChatGPT Enterprise</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Salesforce in ChatGPT is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

ChatGPT matches each request to the right skill, even if you don't know the skill's name. For example, Prep me for my Acme call tomorrow uses the Prep for Customer Calls skill.

Some answers include interactive Salesforce views, such as a list of deals that you can review in the chat.

The skills you can use depend on your product area. See [Product Areas in Salesforce in ChatGPT (Beta)](https://help.salesforce.com/s/articleView?id=platform.chatgpt_product_areas.htm&release=264.0.0&type=5 "Salesforce in ChatGPT includes skills for sales, marketing, and revenue work. Explore what you can do in each product area.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note In each skills reference, an asterisk (\*) marks the skills that can create or update records. Your admin controls whether these skills can make changes, and whether ChatGPT asks you to confirm each change first.

#### See Also

- [Security, Permissions, and Data Handling for Salesforce in ChatGPT (Beta)](https://help.salesforce.com/s/articleView?id=platform.chatgpt_security.htm&release=264.0.0&type=5 "Salesforce in ChatGPT uses the same permission model as the rest of Salesforce. ChatGPT sees only the data that each user has access to. Your company's contract with OpenAI governs how the data is handled after it leaves Salesforce.")
- [Turn On Record Creation and Updates for Salesforce in ChatGPT (Beta)](https://help.salesforce.com/s/articleView?id=platform.chatgpt_write_setup.htm&release=264.0.0&type=5 "Control whether your users can create and update Salesforce records from ChatGPT. Record creation and updates are off by default. In ChatGPT, grant access to Salesforce write tools and select whether ChatGPT asks users to confirm each change before saving.")