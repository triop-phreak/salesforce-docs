---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ce99e9f7fa6bec9f190d51069138ebc6859c7b0543adbb7eac85f67fa546aaa6
title: ConnectApi.OrderSummaryProductLookupOutput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-order-summary-product-lookup-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-order-summary-product-lookup-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4e7e6205213581c7ecd504eac43227e80f4fa76cf1734cd2249468885ec759fc
products:
  - Salesforce Platform
---

# ConnectApi.OrderSummaryProductLookupOutput

Order summary product lookup output.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`canViewProduct`|Boolean|Specifies whether the context user can view the product (true) or not (false).|58.0|
|`errorCode`|String|Error code captured during product load.|58.0|
|`errorMessage`|String|Error message captured during product load.|58.0|
|`fields`|[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String, [`ConnectApi.RecordField`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-recordfield.md)>|Map of requested product fields.|58.0|
|`id`|String|Id of the product|58.0|
|`media`|[`ConnectApi.ProductMedia`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-media.md)|Associated product media.|58.0|
|`variationAttributes`|[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String, `ConnectApi.OrderSummaryProductAttribute`>|Variation attributes (color, size, and so on) associated with the product.|58.0|

