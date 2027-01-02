---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 88cf6eee6ed5e35cfd10b5b31a2078cf5ab63bd383cd42905d474206aa9abfaa
title: ConnectApi.OCIGetInventoryAvailabilityInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-o-c-i-get-inventory-availability.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-o-c-i-get-inventory-availability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 48f8fdb8f29c83cf32d2398d75c8e168cfbd5f4f41b587d11b7c1385dc109f4a
products:
  - Salesforce Platform
---

# ConnectApi.OCIGetInventoryAvailabilityInputRepresentation

Details of a request to retrieve inventory availability.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`includeRelated​Products`|Boolean|Specifies whether the returned inventory level includes variant products if the given product has variants. When set to `true`, only one product ID is accepted. There's a limit of 100 variant products. If the total of variants exceeds 100, no variants are included in the inventory level.|Optional|64.0|
|`locationGroup​Identifier`|String|The External Reference of a location group to retrieve inventory availability data for. Specifying this value retrieves inventory data for all locations belonging to this group.|Optional; can’t combine with `locationGroupIdentifiers` or `locationIdentifiers`|51.0|
|`locationGroup​Identifiers`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<String>|A list of up to 100 External References of location groups to retrieve inventory availability data for.|Optional; can’t combine with `locationGroupIdentifier` or `locationIdentifiers`|51.0|
|`locationIdentifiers`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<String>|A list of up to 100 External References of locations to retrieve inventory availability data for.|Optional; can’t combine with `locationGroupIdentifier` or `locationGroupIdentifiers`|51.0|
|`stockKeepingUnit`|String|The SKU of a product to retrieve inventory availability data for. Specifying a SKU with no locations or location groups returns availability data for that SKU at all inventory locations that aren’t assigned to location groups.|Optional; can’t combine with `stockKeepingUnits`|51.0|
|`stockKeepingUnits`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<String>|A list of up to 100 SKUs of products to retrieve inventory availability data for.|Optional; can’t combine with `stockKeepingUnit`|51.0|
|`useCache`|Boolean|Specifies whether to fetch the inventory data from the cache. The default value is `true`.|Optional|51.0|

