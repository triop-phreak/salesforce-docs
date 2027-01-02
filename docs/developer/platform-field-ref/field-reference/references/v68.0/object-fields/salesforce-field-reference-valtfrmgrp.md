---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7bcb85e60f3f9114b045b998df6e6e21ac271e3d4e2866c9f533a353fcf1373a
title: ValTfrmGrp
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-valtfrmgrp.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-valtfrmgrp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8e816503dff2ee60a501bb36183813ce7af0799ac9a94819770dd91e41bc4943
products:
  - Salesforce Platform
---

# ValTfrmGrp

Represents a rule that determines how an order is broken into sub-orders with specific technical details that help in order fulfillment. The rule can be applied to a commercial or a technical product. This object is available in API version 61.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ValTfrmGrp in the *Dynamic Revenue Orchestrator Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DestinationPrimitiveType`|Destination Primitive Data Type|picklist| |255| | |
|`Id`|Value Transformation Group ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsDestinationEnumerated`|Is Destination an Enumeration|boolean| | | | |
|`IsSourceEnumerated`|Is Source an Enumeration|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`SourcePrimitiveType`|Source Primitive Data Type|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UsageType`|Usage Type|picklist| |255| | |

## ValTfrmGrpHistory

History for tracked fields of ValTfrmGrp.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Value Transformation Group History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`ValTfrmGrpId`|Value Transformation Group ID|reference| |18| | |

## ValTfrmGrpShare

Sharing for ValTfrmGrp.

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

