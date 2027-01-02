---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0fe493f34eaee02adf1bee7d283c70a84d23959fe1fe9fda6e704ea588d6beae
title: ConnectApi.CompositeCommerceProductOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-composite-commerce-product-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-composite-commerce-product-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 865e2e0074f9d0a0d35d6af7695108536161cb5c1e2fe60ca455ab662f4d7ace
products:
  - Salesforce Platform
---

# ConnectApi.CompositeCommerceProductOutputRepresentation

Details of a composite product.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​ErrorResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-error-response.md)>|List of any errors that were returned, including the error code and error message.|61.0|
|`productId`|String|ID of the product record created.|61.0|
|`success`|Boolean|Indicates whether the product was successfully created (`true`) or not (`false`).|61.0|

