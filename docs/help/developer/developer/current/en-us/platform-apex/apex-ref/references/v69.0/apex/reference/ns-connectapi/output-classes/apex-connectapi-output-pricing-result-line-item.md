---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b0bee98d53f375bca1c24ac125a504f43dfe2892b79dda7ad4a9125b6e4ead0e
title: ConnectApi.PricingResultLineItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-pricing-result-line-item.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-pricing-result-line-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 95efb20c4db8673dd9fcee8f6dc32a9c1c6f10bd08ece514d6a245eea1a05e3a
products:
  - Salesforce Platform
---

# ConnectApi.PricingResultLineItem

Pricing result line item.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`error`|[`ConnectApi.​ErrorResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-error-response.md)|Error code and message.|49.0|
|`listPrice`|String|List price for the product.|49.0|
|`lowestUnitPrice`|String|Lowest unit price for the product.|49.0|
|`pricebookEntryId`|String|ID of the pricebook entry.|49.0|
|`productId`|String|ID of the product to price.|49.0|
|`success`|Boolean|Specifies whether the execution was successful (`true`) or not (`false`).|49.0|
|`unitPrice`|String|Unit price for the product.|49.0|

**See Also**  


-   [ConnectApi.PricingResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-pricing-result.md)
-   [ConnectApi.ProductSummary](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-product-summary.md)

