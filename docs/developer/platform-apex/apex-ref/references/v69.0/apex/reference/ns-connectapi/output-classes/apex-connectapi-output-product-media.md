---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d12f62f24fcfee9c92b190b9471fb38945a34d4aa2c4b50339fd50dfa10c782a
title: ConnectApi.ProductMedia
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-product-media.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-media.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1b513b1a39834deacc55a55ea9886d22a5213af83284acd3f753a77a0b56a18e
products:
  - Salesforce Platform
---

# ConnectApi.ProductMedia

Media associated with a product.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`alternateText`|String|Alternative text for the product media.|49.0|
|`contentVersionId`|String|ID of the latest published content version if the media is stored as a ContentDocument. If the image is a customer-provided external URL, the value is `null`. Not supported in enhanced CMS workspaces.|49.0|
|`id`|String|ID of the product image.|49.0|
|`mediaType`|[`ConnectApi.​ProductMediaType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiproductmediatype)|Type of product media. Values are:<ul><li>`Document`</li><li>`Image`</li><li>`Video`</li></ul>|49.0|
|`sortOrder`|Integer|Sort order of a media item within a media group.|49.0|
|`thumbnailUrl`|String|URL of the thumbnail for product media. If a value exists, it should be used for the thumbnail whether the image is natively uploaded or hosted externally. Not supported in enhanced CMS workspaces.|49.0|
|`title`|String|Title of the product media.|49.0|
|`url`|String|URL of the product media.|49.0|

**See Also**  


-   [ConnectApi.CartItemProduct](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-cart-product-summary.md)
-   [ConnectApi.ProductDetail](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-product-detail.md)
-   [ConnectApi.ProductMediaGroup](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-product-media-group.md)
-   [ConnectApi.OrderItemSummaryProduct](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-order-item-summary-product.md)
-   [ConnectApi.ProductSummary](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-product-summary.md)

