---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a08087b393336885afab832c95851a96e14be7b7f9f3439158dc98f20bd73670
title: ConnectApi.TaxAddressesRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-addresses.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-addresses.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ffbd91fba40b069746502d0db734d9366c73e547f98f6bbe39ed5f3afa050f87
products:
  - Salesforce Platform
---

# ConnectApi.TaxAddressesRequest

Addresses, including the Bill To address, Ship From address, Ship to address, and Sold To address.

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`billTo`|[`ConnectApi.​TaxAddress​Request`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-tax-address.md)|Bill To address.|Optional|55.0|
|`shipFrom`|[`ConnectApi.​TaxAddress​Request`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-tax-address.md)|Ship From address.|Optional|55.0|
|`shipTo`|[`ConnectApi.​TaxAddress​Request`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-tax-address.md)|Ship To address.|Optional|55.0|
|`soldTo`|[`ConnectApi.​TaxAddress​Request`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-tax-address.md)|Sold To address.|Optional|55.0|

