---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 242c6e47b58e11f6125406dec644f0f5b46ff49c954727b885821228a1411138
title: Capture Your Lead's Dates of Interest
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_lead_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_lead_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e07c1effda59c41138ef4a7996a9ccf00e5bc2d3b66260410dc021e6b15dc539
description: Use the Earliest Interest Date and Latest Interest Date fields on the Lead object to capture the period during which a prospect is interested in a business transaction. For example, if a prospect expresses interest in buying a new car and some peripheral accessories, a dealer must know what’s the time frame during which they’re looking to buy the items. Accordingly, dealers can initiate communication to quickly qualify and convert the lead.
products:
  - Automotive
release: "264"
---
# Capture Your Lead's Dates of Interest

Use the Earliest Interest Date and Latest Interest Date fields on the Lead object to capture the period during which a prospect is interested in a business transaction. For example, if a prospect expresses interest in buying a new car and some peripheral accessories, a dealer must know what’s the time frame during which they’re looking to buy the items. Accordingly, dealers can initiate communication to quickly qualify and convert the lead.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

The Earliest Interest Date and Latest Interest Date fields are unique to Automotive Cloud. Make sure your admin has added these fields to the Lead page layout.

- Earliest Interest Date: The date from which a lead is interested in a transaction. Typically, dealers start their communication or target their engagement efforts after this date. For example, a customer who expresses interest in purchasing a car model six months after it launches.
- Latest Interest Date: The last date until when a prospect is interested in a particular transaction. Typically dealers try to close all communication and engagement efforts before this date so that the prospect can be qualified in time. For example, a customer who wants to replace their damaged car tires before the end of the month.

For a list of all Lead fields, see [Lead Fields](https://help.salesforce.com/s/articleView?id=sales.leads_fields.htm&type=5&language=en_US).

![Earliest Interest Date and Latesst Interest Date fields on Lead.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_lead_interest_dates.png)

#### See Also

- [_Salesforce Help_: Customize the Lead Page for Automotive](https://help.salesforce.com/s/articleView?id=ind.auto_customize_lead_page_layout.htm&release=264.0.0&type=5 "Capture key information about when a lead is interested in buying, selling, or trading in vehicles and parts. Add relevant fields to the page layout of a Lead record. Add the Lead Products and Lead Preferred Sellers related lists to the page layout to capture information about the items the lead is interested in, the dealers they prefer, and the accounts that provided the leads.")