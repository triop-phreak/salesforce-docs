---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 885ac557b3e787edd989a7a5276e8f682920b4967954214eabb853494591e32e
title: ConnectApi.LineItemResponse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-line-item-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-line-item-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 021e12fe89b3116ad0558b9adf5b2311b57f417bbec6785d41989996cdca513f
products:
  - Salesforce Platform
---

# ConnectApi.LineItemResponse

Response class that stores information about a list of one or more line items on which the tax engine has calculated tax.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`addresses`|[`ConnectApi.​TaxAddresses​Response`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-addresses-output.md)|The Ship From, Ship To, and Sold To addresses used during tax calculation.|55.0|
|`amountDetails`|[`ConnectApi.​TaxAmount​DetailsResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-tax-amount-details-output.md)|Information about tax amount values on the line item.|55.0|
|`effectiveDate`|Datetime|The date that the tax calculation takes effect.|55.0|
|`lineNumber`|String|System-generated number used to identify the tax line.|55.0|
|`productCode`|String|Product code for the product related to the taxed line item.|55.0|
|`quantity`|Double|Quantity of the taxed line item.|55.0|
|`taxCode`|String|Tax code for the taxed line item.|55.0|
|`taxes`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​TaxDetails​Response`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-tax-details-output.md)>|Tax details for each line item in a tax line item output.|55.0|

