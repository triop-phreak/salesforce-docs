---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0fef538db86ab4be1ce0d9d295b5121c92b8b28899d057b861fd60d282badbb8
title: Pricing Calculation Logic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_linear_media_pricing_logic.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_linear_media_pricing_logic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 32ffe1a0e211bf7fc6c4e730aef27c5fa6ef2cf0284cd7708e98f8406df5f224
description: The pricing procedure for linear media products follows a specific sequence to determine the final product price.
products:
  - Media
release: "264"
---
# Pricing Calculation Logic

The pricing procedure for linear media products follows a specific sequence to determine the final product price.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud- Advanced</td></tr></tbody></table>

For calculating spot price, the system:

- Calculates the unit price and total price for each ad quote line units split (spot) record.
- Looks up to the rate card based on the ad space specification and line item fields.
- Sums the unit price for each applicable ad space specification to calculate the spot's unit price.
- Defaults to the price book entry table, if no matching rate card rows are available.

After pricing all spot records, the procedure aggregates the data to the line item level. The system:

- Sums the total price of all spot records for the line item.
- Sums the quantity of all spot records for the line item.
- Divides the aggregated total price by the aggregated total quantity to calculate the net unit price.

After determining the base price, the system applies attribute-based, bundle-based, or volume-based discounts to update the unit price.