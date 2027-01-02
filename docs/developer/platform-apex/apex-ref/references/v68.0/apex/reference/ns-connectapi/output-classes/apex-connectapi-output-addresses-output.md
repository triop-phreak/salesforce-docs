---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9e093d879197f4f8854f9b834d3cc25ff84dd3b189cd61f1ba7885fe2904c824
title: ConnectApi.TaxAddressesResponse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-addresses-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-addresses-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 425262e18f50c851c44b0646b1d587ea35e7d0224f242cc4ca5cf406fe542123
products:
  - Salesforce Platform
---

# ConnectApi.TaxAddressesResponse

The Ship From, Ship To, and Sold To addresses used during tax calculation.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`shipFrom`|[`ConnectApi.​TaxAddress​Response`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-address-output.md)|The Ship From address used in tax calculation.|55.0|
|`shipTo`|[`ConnectApi.​TaxAddress​Response`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-address-output.md)|The Ship To address used in tax calculation.|55.0|
|`soldTo`|[`ConnectApi.​TaxAddress​Response`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-address-output.md)|The Sold To address used in tax calculation.|55.0|

