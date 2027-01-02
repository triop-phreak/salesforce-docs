---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a9c7ea1dff13b955d21942007ff4430d2aafb386e70fd3c87d04bbec13590156
title: ConnectApi.ProductOverview
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-product-overview.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5599ac63a00a48855581f03f12971494d080eba7ba58d83faf1e494e3dd0af8c
products:
  - Salesforce Platform
---

# ConnectApi.ProductOverview

Overview of a product, with summary information about prices, selected fields, and the product’s default image.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`defaultImage`|[`ConnectApi.​ProductMedia`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-media.md)|Media representation of the product's default image.|54.0|
|`error`|[`ConnectApi.​ErrorResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-error-response.md)|Error code and error message.|54.0|
|`fields`|[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String, String>|Map of fields belonging to the product.|54.0|
|`id`|String|ID of the product.|54.0|
|`prices`|[`ConnectApi.​PricingResult​LineItem`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-pricing-result-line-item.md)|Price of the product. <br/>To get pricing information for products in version 58 and later, use the [CommerceStorePricing Class](https://developer.salesforce.com/docs/platform/apex-ref/references/classes/apex-connectapi-commercestorepricing-static-methods.md).|54.0–57.0|
|`sku`|String|SKU of the product.|54.0|
|`success`|Boolean|Represents whether execution was successful and product overview information was retrieved without error.|54.0|

