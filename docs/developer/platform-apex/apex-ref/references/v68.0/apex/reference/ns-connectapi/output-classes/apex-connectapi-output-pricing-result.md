---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 871b2c87e43b4638421023a6875bacb0c9518fd53016ce9fd540076198c5e7bf
title: ConnectApi.PricingResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-pricing-result.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-pricing-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: de95c7e27160f75a555733b8572631dcb22447445da51dde01170318e808e449
products:
  - Salesforce Platform
---

# ConnectApi.PricingResult

Product pricing result.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`currencyIsoCode`|String|Three-letter ISO 4217 currency code associated with the product.|49.0|
|`error`|[`ConnectApi.​ErrorResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-error-response.md)|Error code and message.|49.0|
|`pricingLine​ItemResults`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​PricingResultLineItem`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-pricing-result-line-item.md)>|Pricing result line Items.|49.0|
|`success`|Boolean|Specifies whether the execution was successful (`true`) or not (`false`).|49.0|

