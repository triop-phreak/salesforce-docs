---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cef4e8742ea5a47d252739a745df7592e4ebe4f377f560cbb54cddedb2860738
title: ConnectApi.CompositeCommerceVariationOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-composite-commerce-variation-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-composite-commerce-variation-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: afeb17bfbe7b81b358547464ad6155eb2dcadde5e737fc0a48194fe895313184
products:
  - Salesforce Platform
---

# ConnectApi.CompositeCommerceVariationOutputRepresentation

Details of composite product variations.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​ErrorResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-error-response.md)>|List of any errors that were returned, including the error code and error message.|62.0|
|`productIds`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<String>|IDs of the created product variations.|62.0|
|`success`|Boolean|Indicates whether the product variations were successfully created (`true`) or not (`false`).|62.0|

