---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a4f92a90ce959fa409bb12ab399b55e01a1752df717f6a8eaa30cbca4488bf23
title: How Skills Work in Salesforce in Grok Bot (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/grok_how_skills_work.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.grok_how_skills_work.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d35b11ce9309b1c6200529b65c7fc8a173460aca05c0ae3e1e3ab2bffbd649e5
description: Skills are built-in instructions that tell Grok Bot which Salesforce data to get and what to do with it. Ask in your own words, or name a skill in your request.
products:
  - Platform
release: "264"
---
# How Skills Work in Salesforce in Grok Bot (Beta)

Skills are built-in instructions that tell Grok Bot which Salesforce data to get and what to do with it. Ask in your own words, or name a skill in your request.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires a Grok Bot license from SpaceXSI</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Salesforce in Grok Bot is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

Grok Bot matches each request to the right skill, even if you don't know the skill's name. For example, Prep me for my Acme call tomorrow uses the Prep for Customer Calls skill. To use a specific skill, name it in your request.

Some answers include interactive Salesforce views, such as a list of deals that you can review in the chat. Calendar and Inbox skills, such as View My Calendar and Sweep My Inbox, work better when you also connect your calendar and email apps to Grok Bot.

Certain skills can create or update records. Depending on your settings, Grok Bot can ask you to confirm before it changes a record.

For a complete list of the Sales skills, see [Skills Reference for Salesforce in Grok Bot: Sales (Beta)](https://help.salesforce.com/s/articleView?id=platform.grok_sales_skills_ref.htm&release=264.0.0&type=5 "Find the right Sales skill for prepping calls, reviewing deals, forecasting, and more in Salesforce in Grok Bot (Beta). Skills are grouped by what you want to do, with an example request for each.").