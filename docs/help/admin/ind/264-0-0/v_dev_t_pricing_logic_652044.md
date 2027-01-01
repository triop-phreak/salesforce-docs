---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0437496d096dea4c1193ea49b7dbea681ba5ad6ed2c9894c1f24c0a56df7838
title: Pricing Logic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_pricing_logic_652044.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_pricing_logic_652044.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74cf155c54e0c2df58e6804a29788d7926925ad19f9995c8f939e9cbe32c8e8a
description: A flow drives pricing. Each step in the flow follows a natural language layout. The flow includes Rule Actions and Rule Filters.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Pricing Logic

A flow drives pricing. Each step in the flow follows a natural language layout. The flow includes Rule Actions and Rule Filters.

- The flow drives the Rule execution: Which Rules does the system execute for pricing?
- Rules execute multiple filters: Which order line items should the system adjust?
- The filters trigger pricing actions: How should the pricing change?

Pricing Rules perform the following process:

1. Get list prices.
2. Apply existing customer prices.
3. Apply discounts.
4. Apply taxes.
5. Save the pricing to the order.