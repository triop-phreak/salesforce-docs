---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4a25d6103951b2014a1d4518bfd547cdc30a8b19d79d75672e87c81b79eeebbf
title: ConnectApi.CompositeCommerceProductOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-composite-commerce-product-output.md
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

