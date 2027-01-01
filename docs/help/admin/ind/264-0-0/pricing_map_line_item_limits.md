---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9edccbd3e2d3646559a4d9c9d81c81a0e627e197b0cdb2cd4129aeffaaf855c2
title: Map Line Item Limits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_map_line_item_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_map_line_item_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a6ea0527a5a7d440ec14664cc544576e3f56cbcd64d67e035bcb1f207d00e38d
description: Before you add the Map Line Item element to a pricing procedure, review these limitations and configuration requirements.
products:
  - Revenue Cloud
release: "264"
---
# Map Line Item Limits

Before you add the Map Line Item element to a pricing procedure, review these limitations and configuration requirements.

- Use the Map Line Item element only for standard mapping. Adding custom logic or using the element primarily to persist values can degrade performance during pricing execution.
- The Map Line Item element doesn't support parallel execution. To use this element, disable parallel execution for the pricing procedure.
- Don't use the Map Line Item element together with delta pricing in the same use case.
- The Map Line Item element doesn't support local list variables when Advanced Detail Line Pricing is turned on.
- The Map Line Item element doesn't support derived pricing.
- In both pricing and discovery procedures, place the Map Line Item element second in the procedure, immediately after the Pricing Setting element or the Discovery Settings element.
- The Map Line Item element doesn't support the Date data type when Advanced Detail Line Pricing is turned on.
- To map values to a quote line item detail, place the Map Line Item element second in the procedure, immediately after the Pricing Setting element. Use the Assignment element after the Map Line Item element to initialize the tags used in the Map Line Item element.
- If you add custom fields to entities such as quote line items, quote line item details, order products, or order product details, update the context definition accordingly.
- Map the custom field from the line item to the detail item. Don't write the value directly to the custom detail field. The element saves the value to the detail item when a detail item exists; otherwise, it saves the value to the line item.
- For mapping limits for this element, see [Salesforce Pricing Limits](https://help.salesforce.com/s/articleView?id=ind.pricing_limits.htm&language=en_US&type=5).

#### See Also

- [Advanced Detail Line Pricing Limits](https://help.salesforce.com/s/articleView?id=ind.pricing_advanced_detail_line_pricing_limits.htm&language=en_US)