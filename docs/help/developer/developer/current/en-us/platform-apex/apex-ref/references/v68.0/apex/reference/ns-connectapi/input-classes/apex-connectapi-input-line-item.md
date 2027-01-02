---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d5960f217ce660db806dc3ad79b4f221fb372f93f48203bb8b10ebb64d4a41d0
title: ConnectApi.TaxLineItemRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-line-item.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-line-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 18e72817c2ee21148912c8ad6ab4b1fa157210c34f857a39bdc20a89d6cdeeab
products:
  - Salesforce Platform
---

# ConnectApi.TaxLineItemRequest

A list of line items passed to the tax engine for tax calculation.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`addresses`|[`ConnectApi.​TaxAddresses​Request`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-addresses.md)|Addresses, including the Bill To address, Ship From address, Ship To address, and Sold To address.|Optional|55.0|
|`amount`|Double|Amount of the line item.|Optional|55.0|
|`description`|String|Description of the line item.|Optional|55.0|
|`effectiveDate`|Datetime|Date to apply the tax calculation to the line item.|Optional|55.0|
|`legalEntity`|String|Legal entity that's related to the tax treatment.|Optional|63.0|
|`lineNumber`|String|Line number of the line item.|Optional|55.0|
|`productCode`|String|Product code of the line item.|Optional|55.0|
|`productId`|String|ID of the product.|Optional|63.0|
|`productSKU`|String|Unique identifier of a product that can be used to identify products that are exempted from tax.|Optional|64.0|
|`quantity`|Double|Quantity of the line item.|Optional|55.0|
|`taxCode`|String|Tax code for the line item.|Optional|55.0|
|`unitPrice`|Double|Unit price of the product.|Optional|63.0|

