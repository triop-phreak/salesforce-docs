---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 24080a6e21feda392085d3c01f5cb8c8cfadb1e83329f53f7f1b3138dc6cc281
title: Add Parameters to the Pricing Plan for Cost and Margin
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_add_parameters_to_the_pricing_plan_for_cost_and_margin.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_add_parameters_to_the_pricing_plan_for_cost_and_margin.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b8d2d4f5c9ecf347590672ce6bab9a6405f17252a50f67a34561cfc1f8299929
description: In the Product Console, edit the pricing plan that you want to use to validate the margin ranges. Next, edit the Load Margin Ranges step and add only one of the following parameters you want in the General Properties section.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Add Parameters to the Pricing Plan for Cost and Margin

In the Product Console, edit the pricing plan that you want to use to validate the margin ranges. Next, edit the Load Margin Ranges step and add only one of the following parameters you want in the General Properties section.

- OpportunityMarginRangeVCPName = name\_of\_calculation\_procedure\_for\_opportunity
- QuoteMarginRangeVCPName = name\_of\_calculation\_procedure\_for\_quote
- OrderMarginRangeVCPName = name\_of\_calculation\_procedure\_for\_order

![Default Pricing Plan](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/default_pricing_plan_parameters.png)