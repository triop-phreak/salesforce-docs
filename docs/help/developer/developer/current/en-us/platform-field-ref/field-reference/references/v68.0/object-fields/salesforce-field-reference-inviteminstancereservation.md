---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a633a60abc1da787ba334da22e00f44f5467bcf5108649d6cf828b16269d30c9
title: InvItemInstanceReservation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-inviteminstancereservation.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-inviteminstancereservation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 46974b6ab7809bf15197f8bce5123797cd6c66f940778bccf71691e16f7b6149
products:
  - Salesforce Platform
---

# InvItemInstanceReservation

Represents the inventory reservation for a specific item instance for a given item reservation source. This object is available in API version 67.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see InvItemInstanceReservation in the *Manufacturing Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Inventory Item Instance Reservation ID|id| |18| | |
|`InventoryItemReservationId`|Inventory Item Reservation ID|reference| |18| | |
|`IsAutoReserved`|Auto Reserved|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`ItemInstanceId`|ID|reference| |18| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`ProductItemId`|Product Item ID|reference| |18| | |
|`ReservationDateTime`|Reservation Date|datetime| | | | |
|`ReservationItemSourceId`|Reservation Item Source ID|reference| |18| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## InvItemInstanceReservationHistory

History for tracked fields of InvItemInstanceReservation.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Inventory Item Instance Reservation History ID|id| |18| | |
|`InvItemInstanceReservationId`|Inventory Item Instance Reservation ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

