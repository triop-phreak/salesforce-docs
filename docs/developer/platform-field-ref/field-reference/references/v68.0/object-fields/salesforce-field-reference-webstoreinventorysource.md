---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6b7f0583f6f8580e374b0d769f5de0bf6a9453979e4432137c096d34a84c8768
title: WebStoreInventorySource
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-webstoreinventorysource.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-webstoreinventorysource.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 177500a3bcb226670952f05756dae244bdd9d61a06ed062d184d54fd6b1beddc
products:
  - Salesforce Platform
---

# WebStoreInventorySource

Used to configure the inventory source for a webstore. This object is available in API version 57.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [WebStoreInventorySource](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_webstoreinventorysource.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DoesAllowGuestInventoryLevel`|Allows guest user access to inventory level.|boolean| | | | |
|`Id`|Web Store Inventory Source ID|id| |18| | |
|`InventoryCacheTtl`|Inventory Cache Time To Live (Seconds).|int|9| | | |
|`InventoryDimension`|Inventory Dimension|picklist| |255| | |
|`IsBopisEnabled`|BOPIS Enabled|boolean| | | | |
|`IsChkInvOnActiveCartEnabled`|Check Inventory on Products For an Active Cart.|boolean| | | | |
|`IsDefault`|Default|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsEnabled`|Enabled|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LocationSourceExtRef`|Location Source External Reference|string| |255| | |
|`LocationSourceId`|Location Source ID|reference| |18| | |
|`Name`|Web Store Inventory Source Name|string| |255| | |
|`ReservationDurationInSeconds`|Reservation Duration (Seconds)|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`WebStoreId`|Store ID|reference| |18| | |

