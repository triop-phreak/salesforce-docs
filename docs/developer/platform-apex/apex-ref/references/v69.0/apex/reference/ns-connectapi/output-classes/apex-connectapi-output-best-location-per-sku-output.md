---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dbf04fb8c96139138525e2fa89b69ad2a488f07bf8c4f4b3c4b86ae26afe7c1b
title: ConnectApi.BestLocationPerSKUOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-best-location-per-sku-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-best-location-per-sku-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9caa99c150b8297713084527c3aa1755c9d5abd1c79a2c3b0a2f3de74bdb9895
products:
  - Salesforce Platform
---

# ConnectApi.BestLocationPerSKUOutputRepresentation

A recommended fulfillment location for a specific SKU, including available quantity and score.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.ErrorResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-error-response.md)>|Any errors that were returned.|67.0|
|`locationId`|String|The location's ID.|67.0|
|`quantityAvailable​ToOrder`|Integer|The quantity available to order at this location.|67.0|
|`success`|Boolean|Indicates whether the request succeeded.|67.0|
|`unitScore`|Double|The score for this SKU at this location.|67.0|

