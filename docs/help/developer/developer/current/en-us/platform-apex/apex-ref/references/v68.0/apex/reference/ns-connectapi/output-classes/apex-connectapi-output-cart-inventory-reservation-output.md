---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 407ae29f0cc6907c006a7df1d22824d764ec9d536cc5edd31f80badd833ea81a
title: ConnectApi.CartInventoryReservationOutputRepresentation (Pilot)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-cart-inventory-reservation-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cart-inventory-reservation-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d86a0dd50f13396168db6db6b7771d9c94740e169bfcb4ecced6cc7c58b23061
products:
  - Salesforce Platform
---

# ConnectApi.CartInventoryReservationOutputRepresentation (Pilot)

Inventory Reservation

**note:** This feature is not generally available and is being piloted with certain Customers subject to additional terms and conditions. It is not part of your purchased Services. This feature is subject to change, may be discontinued with no notice at any time in Salesforce’s sole discretion, and Salesforce may never make this feature generally available. Make your purchase decisions only on the basis of generally available products and features. This feature is made available on an AS IS basis and use of this feature is at your sole risk.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errorCode`|String|Error code for this reservation.|58.0|
|`errorMessage`|String|Error message for this reservation.|58.0|
|`inventoryItem​Reservations`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​CartInventory​ItemReservation​OutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cart-inventory-item-reservation-output.md)>|Collection of inventory item reservations.|58.0|
|`reservation​Identifier`|String|Reservation identifier.|58.0|
|`success`|Boolean|Indicates whether the transaction was successful.|58.0|

