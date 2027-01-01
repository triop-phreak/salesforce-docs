---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b9aa18557cee9cbcbd2301f10a59665feda10a654127c27220bfd5de0b01584
title: Rate Card Entries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rm_rate_card_entries.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rm_rate_card_entries.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4202aa0a4e560146967ea3ed7c74d50afebcf2b8a70eefaf6716049349425652
description: Use rate card entries to set rates and rate adjustments that are used to calculate and control the final net rate of each usage resource. The setup ensures that your deals are accurately rated. To make sure products are accurately charged during usage selling, define the pricing for your products in both standard currency and tokens.
products:
  - Revenue Cloud
release: "264"
---
# Rate Card Entries

Use rate card entries to set rates and rate adjustments that are used to calculate and control the final net rate of each usage resource. The setup ensures that your deals are accurately rated. To make sure products are accurately charged during usage selling, define the pricing for your products in both standard currency and tokens.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of <span>Revenue Cloud</span> Advanced</td></tr></tbody></table>

You can configure Rate Card Entries (RCEs) by using either a currency or tokens. However, the Product Usage Resource (PUR) settings for a sellable product determine which rate (currency or token-based) is used during the Usage Selling process. Make sure your PUR configuration aligns with how you want to price the product for sale.

For tokens, create two Rate Card Entries (RCEs).

- To convert usage to tokens, make sure the Rate Unit of Measures is the token unit.
- To convert tokens to currency, make sure the Rate UoM is the currency.

- **[Create a Rate Card Entry for Base Rate Cards](https://help.salesforce.com/s/articleView?id=ind.rm_create_a_base_rate_card_entry.htm&release=264.0.0&type=5)**  
    Define a per-unit rate applicable to the usage resource. When creating a new rate card entry for Base Rate Cards, you define the per-unit rate that will be applied to the usage resource. This per-unit rate specifies the cost or charge for each unit of the resource consumed.
- **[Create a Rate Card Entry For Tier Rate Cards](https://help.salesforce.com/s/articleView?id=ind.rm_create_a_tier_rate_card_entry.htm&release=264.0.0&type=5)**  
    Define different tiers of consumption for a usage resource and set a rate for each of these tiers. With tier-based adjusted rates, provide discounts to customers who have varying consumptions.