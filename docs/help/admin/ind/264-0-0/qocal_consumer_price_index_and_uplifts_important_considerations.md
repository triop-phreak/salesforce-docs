---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c6e1a41b7ce01cd9bd7f8410c788abe0aa359dbc9e7f6e07dc523e06f8e14c16
title: CPI and Renewal Price Uplift Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_consumer_price_index_and_uplifts_important_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_consumer_price_index_and_uplifts_important_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e0896b5dc4a55b793f4fd9fedb6b389e7a20f89ea0a4c5fb6e4ef0ae64c0cb1a
description: Familiarize yourself with the supported product types, field behaviors, and system logic for applying Consumer Price Index (CPI) and renewal price uplifts. Understanding these constraints ensures accurate pricing calculations during asset renewal and helps you determine where uplift data appears in the price waterfall.
products:
  - Revenue Cloud
release: "264"
---
# CPI and Renewal Price Uplift Considerations

Familiarize yourself with the supported product types, field behaviors, and system logic for applying Consumer Price Index (CPI) and renewal price uplifts. Understanding these constraints ensures accurate pricing calculations during asset renewal and helps you determine where uplift data appears in the price waterfall.

## Product and Field Support

Review these functional limitations for price uplifts to ensure your products and quote lines support the feature.

- CPI renewal price uplifts apply only to termed assets.
- One-time and evergreen assets don’t support price uplifts.
- Usage-based products don’t support price uplifts.
- Derived pricing products don't support price uplifts.
- Ramped quote line items and order line items don’t support the Price Uplift field.

## System Behavior and Pricing Logic

Understand how the system processes uplift data during the renewal phase.

- Renewal uplift percent appears in the price waterfall.
- If the asset pricing source is list price, the system ignores the uplift field and doesn’t uplift the price at renewal time.