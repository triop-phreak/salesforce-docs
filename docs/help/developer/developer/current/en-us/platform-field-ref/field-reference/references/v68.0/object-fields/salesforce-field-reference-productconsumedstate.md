---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 62277205a98485b6e21fe9fae47e76a906692431e71993ac07bdfa9ab9542a85
title: ProductConsumedState
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-productconsumedstate.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-productconsumedstate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 95dee445818239a4815c76ef4281534e87cd4752c2ee85fabcbbf0692d46b6f7
products:
  - Salesforce Platform
---

# ProductConsumedState

Represents the status of an item from your inventory that was used to complete a work order or work order line item in Field Service. This object is available in API version 57.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ProductConsumedState in the *Field Service Developer Guide* and *Manufacturing Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ConsumedState`|Consumed State|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Product Consumed State Item ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Product Consumed State Number|string| |255| | |
|`ProductConsumedId`|Product Consumed ID|reference| |18| | |
|`SerializedProductId`|Serialized Product ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## ProductConsumedStateHistory

History for tracked fields of ProductConsumedState.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Product Consumed State History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`ProductConsumedStateId`|Product Consumed State Item ID|reference| |18| | |

