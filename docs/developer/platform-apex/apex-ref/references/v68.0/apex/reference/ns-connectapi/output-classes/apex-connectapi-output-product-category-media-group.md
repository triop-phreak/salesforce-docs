---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 13b85e71650d84ae342e8eeb287485b614ed842485e5905a18900ba489faaa3a
title: ConnectApi.ProductCategoryMediaGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-product-category-media-group.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-category-media-group.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9416936a75bdb93945165c9611d3f5eaa24e415298fbe1429483a915bf617b01
products:
  - Salesforce Platform
---

# ConnectApi.ProductCategoryMediaGroup

Media group associated with a product category.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`developerName`|String|API name of the product category media group.|49.0|
|`id`|String|ID of the product category media group.|49.0|
|`mediaItems`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​ProductCategoryMedia`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-category-media.md)>|List of media items within a product category media group.|49.0|
|`name`|String|Name of the product category media group.|49.0|
|`usageType`|[`ConnectApi.​ProductMedia​UsageType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiproductmediausagetype)|Usage type of a product media item within a media group. Values are:<ul><li>`Attachment`—Product media group with product documents as attachments.</li><li>`Banner`—Product category media group with banner images of the product.</li><li>`Listing`—Product media group with listing images of the product.</li><li>`Standard`—Product media group with standard images and videos of the product.</li><li>`Tile`—Product category media group with tile images of the product.</li></ul>|49.0|

