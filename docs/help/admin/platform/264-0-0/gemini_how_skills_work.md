---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bb173854d66a3c10e5172d8bfae8264954904486a6895fa3c6009f7881b92e30
title: How Skills Work in Salesforce in Google Gemini (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/gemini_how_skills_work.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.gemini_how_skills_work.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ac17025bc77211a81acc517ac0645ed317abbb7538cd4aa2dd41eed26fbb483
description: Skills are built-in instructions that tell Gemini which Salesforce data to get and what to do with it. Ask in your own words, and Gemini picks the right skill. Skills are included in the Salesforce plugin that you install after connecting to the Salesforce Headless 360 connector.
products:
  - Platform
release: "264"
---
# How Skills Work in Salesforce in Google Gemini (Beta)

Skills are built-in instructions that tell Gemini which Salesforce data to get and what to do with it. Ask in your own words, and Gemini picks the right skill. Skills are included in the Salesforce plugin that you install after connecting to the Salesforce Headless 360 connector.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires a Gemini Agent edition</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Salesforce in Google Gemini is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

Gemini matches your request to the right skill, even if you don't know the skill's name. For example, Prep me for my Acme call tomorrow uses the Prep for Customer Calls skill. To use a specific skill, enter a slash (/), and select it, or name the skill in your request.

Calendar and inbox skills, such as View My Calendar and Sweep My Inbox, work better when your calendar and email are also connected.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Skills currently return text-only responses. Salesforce widgets and interactive views, such as record cards and tables, aren't supported yet.

Certain skills can create or update records. Gemini asks you to confirm before it changes a record.

For a full list of Sales skills, see [Skills Reference for Salesforce in Google Gemini: Sales (Beta)](https://help.salesforce.com/s/articleView?id=platform.gemini_sales_skills_ref.htm&release=264.0.0&type=5 "Find the right Sales skill for prepping calls, reviewing deals, forecasting, and more in Salesforce in Google Gemini (Beta). Skills are grouped by what you want to do, with an example request for each.").