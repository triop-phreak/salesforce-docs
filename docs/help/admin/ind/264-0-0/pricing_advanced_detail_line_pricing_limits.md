---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ead3d302a3a118e894e67cd1d2082431907df1f1e091fa094654e208cbfd86e1
title: Advanced Detail Line Pricing Limits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_advanced_detail_line_pricing_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_advanced_detail_line_pricing_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a7862107fe9c36361aa5538fff9a1ccc5e120835b435ce567d8f38828a3095ce
description: Before you add the Advanced Detail Line Pricing element to a pricing procedure, review these limitations and configuration requirements.
products:
  - Revenue Cloud
release: "264"
---
# Advanced Detail Line Pricing Limits

Before you add the Advanced Detail Line Pricing element to a pricing procedure, review these limitations and configuration requirements.

- When Advanced Detail Line Pricing is enabled, the Map Line Item element can't update fields at the header level. To update a header-level field, disable Advanced Detail Line Pricing.
- Avoid using the Advanced Detail Pricing and Map Line Item elements in the same procedure because they perform the same operation.
- When Advanced Detail Pricing is enabled, Derived Pricing element produces inaccurate results for quote line item details.
- Advanced Detail Line Pricing doesn't support parallel execution. To use this feature, turn off parallel execution for the pricing procedure.
- The pricing procedure doesn't validate Advanced Detail Line Pricing configuration at design time.
- The Stop Pricing element doesn't work when Advanced Detail Line Pricing is turned on.
- The Aggregate Price element doesn't work for group calculations when Advanced Detail Line Pricing is turned on.