---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 72f2b80b01b58ec0495064db1056a4f773018dc775afb326004c4042968f6532
title: ConnectApi.ProductCategoryMedia
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-product-category-media.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-category-media.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8392150563e6ba4d2ddfd562312b6288faf8feda4187706d1a98d90aa6bf4c22
products:
  - Salesforce Platform
---

# ConnectApi.ProductCategoryMedia

Media associated with a product category.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`alternateText`|String|Alternative text for the product category media.|49.0|
|`contentVersionId`|String|ID of the latest published content version if the media is stored as a ContentDocument. If the image is a customer-provided external URL, the value is `null`. Not supported in enhanced CMS workspaces.|49.0|
|`id`|String|ID of the product category image.|49.0|
|`mediaType`|[`ConnectApi.​ProductMediaType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiproductmediatype)|Type of product media. Values are:<ul><li>`Document`</li><li>`Image`</li><li>`Video`</li></ul>|49.0|
|`sortOrder`|Integer|Sort order of a media item inside a media group.|49.0|
|`thumbnailUrl`|String|URL of the thumbnail for product media. If a value exists, it should be used for the thumbnail whether the image is natively uploaded or hosted externally. Not supported in enhanced CMS workspaces.|49.0|
|`title`|String|Title of the product category media.|49.0|
|`url`|String|URL of the product category media.|49.0|

**See Also**  


-   [ConnectApi.ProductCategoryMediaGroup](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-product-category-media-group.md)
-   [ConnectApi.ProductCategoryDetail](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-product-category-detail.md)

