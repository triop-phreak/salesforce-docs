---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8e11102438f96c3952e8f7268cbe3f838dd1908e9b1bde219ae07d16746d1caf
title: Promotion Limit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/responses/connect-responses-promotion-limit.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-promotion-limit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 844b7dc7d7d0d2db4f0bb68df39baa06dbd79c3bb2db0092d883c78c8ed92f5f
products:
  - Marketing
---

# Promotion Limit

Output representation of the promotion limit of an eligible promotion.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`limitCurrent​Attainment`|Double|Value of the promotion's limit that has been attained so far.|Small, 60.0|60.0|
|`limitTarget`|Double|Value beyond which the promotion can't be applied for customer carts.|Small, 60.0|60.0|
|`limitType`|String|Type of the promotion limit.|Small, 60.0|60.0|

Possible values are:

-   `CartItemCount`—Maximum number of cart items the promotion applies to. This value maps to **Per Line Item** in Salesforce Lightning.
-   `OrderCount`—Maximum number of carts the promotion applies to. This value maps to **Per Cart** in Salesforce Lightning.

