---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c48050acf31e5d48538958caedd02444fa1c0d0ab907883682f02782af78d6af
title: InventoryReservation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-inventoryreservation.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-inventoryreservation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 376510bee172a690ff6273166a6a018059f59509f67aa7c7dffb86660270e9e3
products:
  - Salesforce Platform
---

# InventoryReservation

Stores information about the status of cart inventory reservations in B2B and D2C Commerce. This object is available in API version 60.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [InventoryReservation](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_inventoryreservation.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ErrorCode`|Error Code|string| |255| | |
|`ErrorMessage`|Error Message|textarea| |2000| | |
|`Id`|Inventory Reservation ID|id| |18| | |
|`InventoryReservationName`|Inventory Reservation Number|string| |255| | |
|`InventoryUsageType`|Usage Type|picklist| |255| | |
|`IsAsyncOperationInProgress`|Async Operation in Progress|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsSuccess`|Latest Operation Succeeded|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ReservationDate`|Reservation Date|datetime| | | | |
|`ReservationDurationInSeconds`|Reservation Duration in Seconds|int|9| | | |
|`ReservationIdentifier`|Reservation Identifier|string| |255| | |
|`ReservationSourceId`|Reservation Source ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## InventoryReservationShare

Sharing for InventoryReservation.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Share](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccessLevel`|Custom Object Access|picklist| |40| | |
|`Id`|Custom Object Share ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ParentId`|Parent ID|reference| |18| | |
|`RowCause`|Row Cause|picklist| |40| | |
|`UserOrGroupId`|User/Group ID|reference| |18| | |

