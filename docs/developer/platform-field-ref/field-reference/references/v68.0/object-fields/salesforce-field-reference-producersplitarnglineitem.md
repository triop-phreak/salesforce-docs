---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 35c542df7c118db85f8ed9b55308c2aa06b7f26f6dda12a424d95c303452802d
title: ProducerSplitArngLineItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-producersplitarnglineitem.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-producersplitarnglineitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7a418603c912561e2efd797fee5dd9bc3ddff04484a007943f45ce3b30a65d68
products:
  - Salesforce Platform
---

# ProducerSplitArngLineItem

Represents compensation information for a producer associated with service or an item. This object is available in API version 61 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ProducerSplitArngLineItem in the *Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Producer Split Arrangement Line Item ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ProducerId`|Producer ID|reference| |18| | |
|`ProducerRelationType`|Producer Relation Type|picklist| |40| | |
|`ProducerRole`|Producer Role|picklist| |40| | |
|`ProducerSplitArrangementId`|Producer Split Arrangement ID|reference| |18| | |
|`ShouldReceiveRoundedAmount`|Receive Rounded Amount|boolean| | | | |
|`SplitAmount`|Split Amount|currency| | |18|2|
|`SplitPercentage`|Split Percentage|percent| | |16|2|
|`SplitType`|Split Type|picklist| |40| | |
|`SseqProducerSplitArngId`|Producer Split Arrangement ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## ProducerSplitArngLineItemHistory

History for tracked fields of ProducerSplitArngLineItem.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Producer Split Arrangement Line Item History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`ProducerSplitArngLineItemId`|Producer Split Arrangement Line Item ID|reference| |18| | |

## ProducerSplitArngLineItemShare

Sharing for ProducerSplitArngLineItem.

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

