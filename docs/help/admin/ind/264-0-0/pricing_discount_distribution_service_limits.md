---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b431c5a18f34273ccad888c7eaf3f89b0e71d22d70bbf1bb5f61a842b12df0aa
title: Discount Distribution Service Limits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_discount_distribution_service_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_discount_distribution_service_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 52ad7a09efd68272ff2cad95aeacab5bdfe6e822f16992876e6e612ebd9f3e42
description: "Before adding the Discount Distribution Service element to your pricing procedure, keep these points in mind:"
products:
  - Revenue Cloud
release: "264"
---
# Discount Distribution Service Limits

Before adding the Discount Distribution Service element to your pricing procedure, keep these points in mind:

- You can't apply discount distribution to a pricing procedure that was used to calculate a product's derived price.
- While Proration and Subscription elements update the LineItemSubTotal variable by multiplying the ProrationMultiplier with the NetUnitPrice tag, the Discount Distribution Service only utilizes the NetUnitPrice variable for its pricing calculations. If you intend to use the total subscription price, use a Formula element and provide the formula `-Proration Multiplier * NetUnitPrice`. Then, use the output of this formula as the InputPrice variable for calculations within the Discount Distribution Service element.
- The Discount Distribution Service element must be the last element in the pricing procedure. Only a rounding element that handles currency decimal precision can follow it.
- Use the Discount Distribution Service element only once per pricing procedure.
- Include a Discount Distribution Service element in only one pricing procedure within a procedure plan.
- Place the pricing procedure that contains the Discount Distribution Service element last in your procedure plan. Adding procedures after it can cause pricing calculation errors.