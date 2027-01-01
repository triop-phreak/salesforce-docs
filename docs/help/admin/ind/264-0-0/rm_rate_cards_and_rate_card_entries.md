---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa7657e50ac3045ef2dd6b9e0fe5b9efa73c861ca66a31b0066341ed06898b99
title: Rate Cards and Rate Card Entries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rm_rate_cards_and_rate_card_entries.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rm_rate_cards_and_rate_card_entries.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1f5aca4d8228a93e9d962197d89acb28778e4c0436663a7e64b8c1beae9ebcdc
description: Define the rules that are used to rate the consumption of a group of usage resources within a product. If the customer consumes the usage resource beyond the granted limits or period, specific rates are applied.
products:
  - Revenue Cloud
release: "264"
---
# Rate Cards and Rate Card Entries

Define the rules that are used to rate the consumption of a group of usage resources within a product. If the customer consumes the usage resource beyond the granted limits or period, specific rates are applied.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

To define rates on the consumption quantity based on consumption tiers and the rate-impacting attributes of the usage resource, use rate card entries. Each entry is linked to one rate card and these rate card entries are effective until the specified effective dates. Manage the lifecycle of your rate card entries using the Status field, which allows you to set entries as draft, active, or inactive. You can transition draft entries to either active or inactive. Additionally, you can deactivate active entries or reactivate them as needed.

- **[Create a Rate Card](https://help.salesforce.com/s/articleView?id=ind.rm_create_a_rate_card.htm&release=264.0.0&type=5)**  
    A rate card defines the group of rules that are applicable to rate the usage resources granted with the sold product.
- **[Rate Card Entries](https://help.salesforce.com/s/articleView?id=ind.rm_rate_card_entries.htm&release=264.0.0&type=5)**  
    Use rate card entries to set rates and rate adjustments that are used to calculate and control the final net rate of each usage resource. The setup ensures that your deals are accurately rated. To make sure products are accurately charged during usage selling, define the pricing for your products in both standard currency and tokens.