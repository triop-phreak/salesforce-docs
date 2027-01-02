---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c1f0e620177317f160f60f0ee3d979cf00d5d4e08fa7b2551a3126f64c23d130
title: ConnectApi.ProductMediaGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-product-media-group.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-media-group.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a69ed8a2d8fd614f6575ff97206d4d64427e8d91471bfbcec28f072545a84a40
products:
  - Salesforce Platform
---

# ConnectApi.ProductMediaGroup

Media group associated with a product.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`developerName`|String|API name of the product media group.|49.0|
|`id`|String|ID of the product media group.|49.0|
|`mediaItems`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​ProductMedia`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-media.md)>|List of media items within a product media group.|49.0|
|`name`|String|Name of the product media group.|49.0|
|`usageType`|[`ConnectApi.​ProductMedia​UsageType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiproductmediausagetype)|Usage type of a product media item within a media group. Values are:<ul><li>`Attachment`—Product media group with product documents as attachments.</li><li>`Banner`—Product category media group with banner images of the product.</li><li>`Listing`—Product media group with listing images of the product.</li><li>`Standard`—Product media group with standard images and videos of the product.</li><li>`Tile`—Product category media group with tile images of the product.</li></ul>|49.0|

**See Also**  


-   [ConnectApi.ProductDetail](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-product-detail.md)
-   [ConnectApi.ProductCategoryDetail](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-product-category-detail.md)

