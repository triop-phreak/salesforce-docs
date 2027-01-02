---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e43b8b47f61999736cf0cb3548d66698da3eda4ac3f1128a9e29a827fb3c228e
title: InventoryItemReservation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-inventoryitemreservation.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-inventoryitemreservation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 061b3e058fb8cbc89b9453617221f4bf09f03af78bc47b09e3ceda0737333008
products:
  - Salesforce Platform
---

# InventoryItemReservation

Used to store inventory item reservation information for a specific product and location. This object is available in API version 60.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [InventoryItemReservation](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_inventoryitemreservation.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`ErrorCode`|Error Code|string| |255| | |
|`ErrorMessage`|Error Message|textarea| |2000| | |
|`Id`|Inventory Item Reservation ID|id| |18| | |
|`InventoryItemReservationName`|Inventory Item Reservation Number|string| |255| | |
|`InventoryReservationId`|Inventory Reservation ID|reference| |18| | |
|`IsAutoReserved`|Auto Reserved|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`ItemReservationSourceId`|Item Reservation Source ID|reference| |18| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`ProductId`|Product ID|reference| |18| | |
|`ProductItemId`|Product Item ID|reference| |18| | |
|`Quantity`|Quantity|double| | |18|0|
|`ReservationDateTime`|Reservation Date|datetime| | | | |
|`ReservedAtLocationId`|Reserved At Location ID|reference| |18| | |
|`Status`|Status|picklist| |255| | |
|`StockKeepingUnit`|Stock Keeping Unit|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

