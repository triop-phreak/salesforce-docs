---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fe0c68a6363d612359723f8b9d60605dbf6bc6b7dd7ef929dd2c3fc7e500c798
title: ConnectApi.BuyerProductSummaryRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-buyer-product-summary.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-buyer-product-summary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4f491e9ce7c471429f8c38eb790d798e13a9466323ef8ad86677a773fa67c4f5
products:
  - Salesforce Platform
---

# ConnectApi.BuyerProductSummaryRepresentation

Representation of the buyer's product summary.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`id`|String>|ID of the product.|66.0|
|`name`|String|Name of the product.|66.0|
|`image`|[`ConnectApi.ProductImageOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-image-output.md)|Product summary information for the line item.|66.0|
|`variationAttributes`|[`ConnectApi.ProductVariationAttributesRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-buyer-product-summary.md)|List of variation attributes (color, size, and so on) associated with the product.|66.0|
|`fields`|[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String, [`ConnectApi.RecordFieldRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-recordfield.md)>|Product summary details for the line item.|66.0|
|`sku`|String|Stock Keeping Unit (SKU) of the product.|66.0|
|`canViewProduct`|Boolean|Indicates whether the context user can view the product (`true`) or not (`false`).|66.0|
|`success`|Boolean|Indicates whether the request was successful (`true`) or not (`false`).|66.0|

