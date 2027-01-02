---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eace1ac2911da1a27572b50d5175721123e586125a8ecb00e4c46aad65f59b31
title: ConnectApi.ProductPriceEntry
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-product-price-entry.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-price-entry.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3becd45ca315b58e8184abbba1bc328792481711130b8258bd26f818e7145a79
products:
  - Salesforce Platform
---

# ConnectApi.ProductPriceEntry

Line item price for the product.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`error`|[`ConnectApi.​ErrorResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-error-response.md)|Error code and error message.|56.0|
|`listPrice`|String|List price for the product entry.|56.0|
|`priceAdjustment`|[`ConnectApi.​PriceAdjustment​Schedule`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-price-adjustment-schedule.md)|Price adjustment schedule.|56.0|
|`pricebookEntryId`|String|ID of the pricebook entry.|56.0|
|`productSelling​ModelId`|String|ID of the product selling model. If no product selling model ID is specified in a request parameter, this property is empty.|56.0|
|`success`|Boolean|Specifies whether execution was successful (`true`) or not (`false`).|56.0|
|`unitPrice`|String|Unit price for the product entry.|56.0|

