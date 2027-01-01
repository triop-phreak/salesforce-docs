---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 189569038cf8b3da26e3a716bc4770d65e4ffa1037784b1412ac62bb2cd8d5c5
title: New and Changed Objects for Promotions in Agentforce Revenue Management (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_revenue_cloud_promos_new_changed_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_revenue_cloud_promos_new_changed_objects.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 690a8a3a5450c41fa877cf8644749334fcd525f6b78f3bcf71f52225a14b6513
description: Store and access promotion-related data with these new objects and changes to existing Agentforce Revenue Management, formerly Revenue Cloud, objects.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# New and Changed Objects for Promotions in Agentforce Revenue Management (Beta)

Store and access promotion-related data with these new objects and changes to existing Agentforce Revenue Management, formerly Revenue Cloud, objects.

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