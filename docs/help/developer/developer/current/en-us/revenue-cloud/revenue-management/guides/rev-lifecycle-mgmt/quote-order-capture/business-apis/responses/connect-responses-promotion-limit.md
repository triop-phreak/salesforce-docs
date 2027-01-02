---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3805d3d87d8b401b4c95c647c5578afedd77b16123fb046dfb6ebd1da4f92aff
title: Promotion Limit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/responses/connect-responses-promotion-limit.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-promotion-limit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 19f0cc29a8e98bf3b2f5396736760311921b2c04b4b43fdd97ac30cff2897aa7
products:
  - Revenue Cloud
---

# Promotion Limit

Output representation of the details of the promotion limit of an eligible promotion.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`limitCurrent​Attainment`|Double|Current attainment of the promotion's limit value.|Big, 66.0|66.0|
|`limitTarget`|Double|Value beyond which the promotion can't be applied to customer carts.|Big, 66.0|66.0|
|`limitType`|String|Limit type for the promotion. Valid values are `CartItemCount`—Specifes the limit type that represents the maximum number of cart items the promotion can applied for or `OrderCount`—Specifies the limit type that represents the maximum number of carts the promotion can applied for.|Big, 66.0|66.0|

