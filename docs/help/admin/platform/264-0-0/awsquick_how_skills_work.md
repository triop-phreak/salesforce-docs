---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2168298283bf7d100f83f0192cf794b83f4544a8345b0051ed5ce11504e0454a
title: How Skills Work in Salesforce in AWS Quick (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/awsquick_how_skills_work.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.awsquick_how_skills_work.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c2475f8ae7b84d4ddc082e4ede72ac2ed169220bdae28ca19fd0ee2da6857584
description: Skills are built-in instructions that tell AWS Quick which Salesforce data to get and what to do with it. Ask in your own words, and AWS Quick picks the right skill.
products:
  - Platform
release: "264"
---
# How Skills Work in Salesforce in AWS Quick (Beta)

Skills are built-in instructions that tell AWS Quick which Salesforce data to get and what to do with it. Ask in your own words, and AWS Quick picks the right skill.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires an AWS Quick Enterprise subscription</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Salesforce in AWS Quick is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

AWS Quick matches each request to the right skill, even if you don't know the skill's name. For example, Prep me for my Acme call tomorrow uses the Prep for Customer Calls skill. To use a specific skill, name it in your request.

Some answers include interactive Salesforce views, such as a list of deals that you can review in the chat. Calendar and inbox skills, such as View My Calendar and Sweep My Inbox, work better when your calendar and email apps are also connected in AWS Quick.

Certain skills can create or update records. Depending on your settings, AWS Quick can ask you to confirm before it changes a record.

For the full list of Sales skills, see [Skills Reference for Salesforce in AWS Quick: Sales (Beta)](https://help.salesforce.com/s/articleView?id=platform.awsquick_sales_skills_ref.htm&release=264.0.0&type=5 "Find the right Sales skill for prepping calls, reviewing deals, forecasting, and more in Salesforce in AWS Quick (Beta). Skills are grouped by what you want to do, with an example request for each.").