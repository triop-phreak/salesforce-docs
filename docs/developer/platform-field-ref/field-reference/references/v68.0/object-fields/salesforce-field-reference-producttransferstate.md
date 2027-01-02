---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0a658b025b785b3096e38c9f2fb12780a4b08b082f950d80e8b2ac24f404c610
title: ProductTransferState
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-producttransferstate.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-producttransferstate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5c35a996099dbb8e4dd5a083f3cd6156ddc71a44bad9a8f27e4991bba9f17871
products:
  - Salesforce Platform
---

# ProductTransferState

Represents an action taken to associate a serialized product with a product transfer. The new state is a result of the action. A product transfer state record is created when serialized products are attached to the product transfer. This object is available in API version 60.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ProductTransferState in the *Manufacturing Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Action`|Action|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Product Transfer State Item ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Product Transfer State Number|string| |255| | |
|`ProductTransferId`|Product Transfer ID|reference| |18| | |
|`SerializedProductId`|Serialized Product ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TransferState`|Transfer State|picklist| |255| | |

## ProductTransferStateHistory

History for tracked fields of ProductTransferState.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Product Transfer State History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`ProductTransferStateId`|Product Transfer State Item ID|reference| |18| | |

