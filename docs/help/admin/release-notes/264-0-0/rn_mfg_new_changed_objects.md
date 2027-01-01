---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c94fe8470f60c435440dd8df528415ca447a3539f12c6497c6598f14a28927cf
title: New and Changed Objects for Manufacturing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_mfg_new_changed_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_mfg_new_changed_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bcd866389bfe2451d341b81779670bcd8c11cb776011bd51999988e347e2111d
description: Do more with the new and updated objects for Manufacturing.
products:
  - Cross Cloud
release: "264"
---
# New and Changed Objects for Manufacturing

Do more with the new and updated objects for Manufacturing.

## New Objects

Define the sequence of calculation steps used to determine a price.

Use the new Trade Mobile Pricing Calculation Schema object.

Define an individual step within a calculation schema, such as a discount, surcharge, or subtotal calculation.

Use the new Trade Mobile Pricing Calculation Schema Step object.

Determine which calculation schema applies to an order based on sales org, account price type, and order pricing type.

Use the new Trade Mobile Pricing Calc Schema Determination object.

Define the pricing specification used in a calculation step, such as a price, discount, flat rate, or free good.

Use the new Trade Mobile Pricing Specification object.

Define the strategy used to search for applicable pricing conditions.

Use the new Trade Mobile Pricing Search Strategy object.

Define an individual step within a search strategy, such as searching by account hierarchy or product hierarchy.

Use the new Trade Mobile Pricing Search Strategy Step object.

Define a key type used to search for complex pricing conditions.

Use the new Trade Mobile Pricing Key Type object.

Define an individual key attribute used to determine a complex pricing condition.

Use the new Trade Mobile Pricing Key Attribute object.

Store pricing data synced from an external pricing source, keyed by account, product, and date range.

Use the new External Pricing Key Value object.

Store the scale or tier thresholds for a graduated pricing key value, such as volume-based discounts.

Use the new External Pricing Key Value Tier object.

View the consolidated set of pricing conditions calculated for an account and product.

Use the new External Pricing Key Value Consolidated View object.