---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 241662c3e09b33931e7d2f3d784b255d1d849431d39173f31de5c1ddab9f3837
title: ConnectApi.PromotionParentProductsInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-promotion-parent-products.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-promotion-parent-products.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5aa16224d8595901288a3a69bc58e824b06bd1f99df8e15046ea6fb93bafa22c
products:
  - Salesforce Platform
---

# ConnectApi.PromotionParentProductsInput

IDs of a parent product and variation product.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`childProductId`|String|ID of the variation product.|Required|57.0|
|`parentProductId`|String|ID of the parent product.|Required|57.0|

**See Also**  


-   [ConnectApi.PromotionEvaluateInput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-promotion-evaluate.md)
-   [evaluate(salesTransaction)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-commercepromotions-static-methods.md#evaluatesalestransaction)

