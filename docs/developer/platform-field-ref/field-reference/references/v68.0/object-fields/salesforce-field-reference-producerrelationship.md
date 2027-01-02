---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4cc5109384129d332071cb8a23ae5e0839d3541ec621f21770e061abc6ee4656
title: ProducerRelationship
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-producerrelationship.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-producerrelationship.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7414e6de29d01ed2aac51c3f5455d3c541a61124c8982c659ca753ca152a7ce1
products:
  - Salesforce Platform
---

# ProducerRelationship

Represents the relationship between producer team and associated producers. This object is available in API version 62 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ProducerRelationship in the *Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EffectiveDate`|Effective Date|date| | | | |
|`EndDate`|End Date|date| | | | |
|`Id`|Producer Relationship ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ProducerId`|Producer ID|reference| |18| | |
|`RelatedProducerId`|Producer ID|reference| |18| | |
|`RelatedProducerRole`|Related Producer Role|picklist| |40| | |
|`ShouldReceiveRoundedAmount`|Receive Rounded Amount|boolean| | | | |
|`SplitAmount`|Split Amount|currency| | |18|2|
|`SplitPercent`|Split Percent|percent| | |5|2|
|`SystemModstamp`|System Modstamp|datetime| | | | |

## ProducerRelationshipHistory

History for tracked fields of ProducerRelationship.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Producer Relationship History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`ProducerRelationshipId`|Producer Relationship ID|reference| |18| | |

## ProducerRelationshipShare

Sharing for ProducerRelationship.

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

