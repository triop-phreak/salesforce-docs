---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4584782c0fe47ee07a21ecf29ea1e9b5e7c11bafbb60a098d5eedac48f71da26
title: ProducerCommission
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-producercommission.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-producercommission.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: be4322bb0b8e421006e62fde6a285e33e902485a18e9f61953372ab6e8dd52c8
products:
  - Salesforce Platform
---

# ProducerCommission

Represents a producer's commission for an insurance policy. The commission can be calculated from the commissionable transactions or can be populated from an external system. This object is available in API version 51.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ProducerCommission](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_producercommission.htm) in the *Developer Guide* and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CommissionAmount`|Commission Amount|currency| | |18|2|
|`CommissionStatementLineItemId`|Commission Statement Line Item ID|reference| |18| | |
|`CommissionableAmount`|Commissionable Amount|currency| | |18|2|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Producer Commission ID|id| |18| | |
|`InsurancePolicyAssetId`|Insurance Policy Asset ID|reference| |18| | |
|`InsurancePolicyCoverageId`|Insurance Policy Coverage ID|reference| |18| | |
|`InsurancePolicyId`|Insurance Policy ID|reference| |18| | |
|`InsurancePolicyTransactionId`|Insurance Policy Transaction ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MaxCommissionAmount`|Max Commission Amount|currency| | |18|2|
|`MinCommissionAmount`|Min Commission Amount|currency| | |18|2|
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ParentProducerCommissionId`|Producer Commission ID|reference| |18| | |
|`PaymentDatetime`|Payment Date|datetime| | | | |
|`ProcessingProducerId`|Producer ID|reference| |18| | |
|`ProducerAllocationAmount`|Producer Allocation Amount|currency| | |18|2|
|`ProducerId`|Producer ID|reference| |18| | |
|`ProducerProductionCode`|Producer Production Code|string| |255| | |
|`ProducerSplitArngLineItemId`|Producer Split Arrangement Line Item ID|reference| |18| | |
|`ProducerSplitAssignmentId`|Producer Split Assignment ID|reference| |18| | |
|`ProducerSplitRoleAssignmentId`|Producer Split Role Assignment ID|reference| |18| | |
|`SourceSystem`|Source System|string| |255| | |
|`SourceSystemIdentifier`|Source System Identifier|string| |255| | |
|`Status`|Status|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Type|picklist| |40| | |

## ProducerCommissionFeed

Feed tracking for ProducerCommission.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Feed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BestCommentId`|Best Comment ID|reference| |18| | |
|`Body`|Body|textarea| |10000| | |
|`CommentCount`|Comment Count|int|9| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Feed Item ID|id| |18| | |
|`InsertedById`|InsertedBy ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsRichText`|Is Rich Text|boolean| | | | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LikeCount`|Like Count|int|9| | | |
|`LinkUrl`|Link URL|url| |1000| | |
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |

## ProducerCommissionHistory

History for tracked fields of ProducerCommission.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Producer Commission History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`ProducerCommissionId`|Producer Commission ID|reference| |18| | |

## ProducerCommissionShare

Sharing for ProducerCommission.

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

