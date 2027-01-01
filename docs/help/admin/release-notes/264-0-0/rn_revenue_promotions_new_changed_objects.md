---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f7bf4740657009a54c1481d4a80a356b0ee065179c734b9c4c186f1499d7ae4
title: New and Changed Objects for Promotions in Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_revenue_promotions_new_changed_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_revenue_promotions_new_changed_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 077012fdbd42adda7233a775fc1637912e002df14e02fcd8b85352b9ec40009e
description: Store and access promotion-related data with these new objects and changes to existing Agentforce Revenue Cloud, formerly Revenue Cloud, objects.
products:
  - Cross Cloud
release: "264"
---
# New and Changed Objects for Promotions in Revenue Cloud

Store and access promotion-related data with these new objects and changes to existing Agentforce Revenue Cloud, formerly Revenue Cloud, objects.

**Create a junction between an asset and a promotion that’s applied to the asset**

Use the new AssetActionSrcPriceAdjustment object.

**Specify the date and time when a promotion is applied to an order item**

Use the AppliedPromotionDate field on the existing OrderItemAdjustmentLineItem object.

**Specify the coupon code to apply a manual promotion to an order item**

Use the CouponCode field on the existing OrderItemAdjustmentLineItem object.

**Specify the date and time when a promotion is applied to a quote line**

Use the AppliedPromotionDate field on the existing QuoteLinePriceAdjustment object.

**Specify the coupon code to apply a manual promotion to a quote line**

Use the CouponCode field on the existing QuoteLinePriceAdjustment object.