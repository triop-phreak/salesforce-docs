---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d410e139356681268e12a403658135a840346adf8efc9d8078438b13ae50699d
title: How Record Creation and Updates Work in Salesforce in ChatGPT (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/chatgpt_record_crud.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.chatgpt_record_crud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b329cc892aabcc0aff0b4ff0576d0a195d1ced0ce95d54f39be09a29ccf748c
description: Learn how permissions, validation rules, and approval settings apply when Salesforce in ChatGPT creates and updates records.
products:
  - Platform
release: "264"
---
# How Record Creation and Updates Work in Salesforce in ChatGPT (Beta)

Learn how permissions, validation rules, and approval settings apply when Salesforce in ChatGPT creates and updates records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience, Salesforce Classic, and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires ChatGPT Business or ChatGPT Enterprise</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Salesforce in ChatGPT is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_important.png)

Important For users to create and update records in Salesforce in ChatGPT, a ChatGPT workspace admin must allow the Salesforce write tools and set the dispatch tool to **Needs approval** (recommended) or **Always allowed**. Setting the dispatch tool to **Deny** keeps Salesforce in ChatGPT read only. See [Turn On Record Creation and Updates for Salesforce in ChatGPT (Beta)](https://help.salesforce.com/s/articleView?id=platform.chatgpt_write_setup.htm&release=264.0.0&type=5 "Control whether your users can create and update Salesforce records from ChatGPT. Record creation and updates are off by default. In ChatGPT, grant access to Salesforce write tools and select whether ChatGPT asks users to confirm each change before saving.").

Salesforce in ChatGPT supports metadata-driven agent UI when validating record create and update on Salesforce objects. For more details, see [Metadata-Driven Agent UI in Headless Experiences](https://help.salesforce.com/s/articleView?id=platform.metadata_driven_agent_ui.htm&language=en_US).

## How Approval Works

If the dispatch tool is set to **Needs approval**, ChatGPT shows the user the proposed change and waits for them to confirm it. Then it makes the change and checks that it was saved. Users can also ask for changes that aren't part of a skill, such as Move the Acme deal to negotiation.

## Skills That Create and Update Records

Each product area has its own skills. In each product area's skills reference, an asterisk (\*) marks the skills that can create and update records.

- [Skills Reference for Salesforce in ChatGPT: Sales (Beta)](https://help.salesforce.com/s/articleView?id=platform.chatgpt_sales_skills_ref.htm&release=264.0.0&type=5 "Find the right Sales skill for prepping calls, reviewing deals, forecasting, and more in Salesforce in ChatGPT. Skills are grouped by what you want to do, with an example request for each.")
- [Skills Reference for Salesforce in ChatGPT: Marketing (Beta)](https://help.salesforce.com/s/articleView?id=platform.chatgpt_marketing_skills_ref.htm&release=264.0.0&type=5 "Find the right Marketing skill for planning campaigns, drafting content, and building segments in Salesforce in ChatGPT. Skills are grouped by what you want to do, with an example request for each.")
- [Skills Reference for Salesforce in ChatGPT: Revenue Cloud (Beta)](https://help.salesforce.com/s/articleView?id=platform.chatgpt_revenue_cloud_skills_ref.htm&release=264.0.0&type=5 "Browse the skills for Revenue teams available in Salesforce in ChatGPT, organized by use case.")