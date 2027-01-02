---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 18b1421ee16f9d3a8a35ee6928432ff229feef47ebbb051c7d2260ed3a479e51
title: ConnectApi.OCIInventoryRecordOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-o-c-i-inventory-record-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-o-c-i-inventory-record-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6f604dd802f945b5c615036d22649c89f36539fc51b3e3f7966cced7054a4de9
products:
  - Salesforce Platform
---

# ConnectApi.OCIInventoryRecordOutputRepresentation

Inventory availability data for a product.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`availableToFulfill`|Double|The Available To Fulfill quantity.|51.0|
|`availableToOrder`|Double|The Available To Order quantity.|51.0|
|`effectiveDate`|Datetime|The effective date of the inventory. Indicates if the SKU exists in the inventory.|51.0|
|`exists`|Boolean|Indicates if the SKU exists in the inventory.|62.0|
|`futures`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​OCIFutureInventory​OutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-o-c-i-future-inventory-output.md)>|A list of any expected future inventory restocks.|51.0|
|`onHand`|Double|The On Hand quantity.|51.0|
|`reserved`|Double|The Reserved quantity.|51.0|
|`safetyStockCount`|Double|The Safety Stock Count.|51.0|
|`stockKeepingUnit`|String|The SKU of the product.|51.0|

