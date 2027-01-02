---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2017d7c897cbf908f449505a8426ba61b83565c26af1a17e5f314f852c760ff4
title: UsageRatableSummary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-usageratablesummary.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-usageratablesummary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fb8a50be9aca514eb01c88e15dcf97379e169f4cf4285941bbfe660c1abe4e92
products:
  - Salesforce Platform
---

# UsageRatableSummary

Represents the aggregation of the usage summaries that are used to calculate the rate at which the overages are charged. This object is available in API version 63.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see UsageRatableSummary in the *Usage Management Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`AssetId`|Asset ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EndDateTime`|End Date Time|datetime| | | | |
|`ErrorCode`|Error Code|picklist| |255| | |
|`ErrorDescription`|Error Description|string| |255| | |
|`GrantBindingTargetId`|Binding Object ID|reference| |18| | |
|`Id`|Usage Ratable Summary ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`NetUnitRate`|Net Unit Rate|double| | |18|6|
|`NetUnitRateUomId`|Unit of Measure ID|reference| |18| | |
|`OverageQuantity`|Overage Quantity|double| | |18|6|
|`OverageQuantityUomId`|Unit of Measure ID|reference| |18| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`RatingDecisionDateTime`|Rating Decision Date Time|datetime| | | | |
|`RatingExecutionIdentifier`|Rating Execution Identifier|string| |80| | |
|`RatingRequestId`|Rating Request ID|reference| |18| | |
|`SourceUsageResourceId`|Usage Resource ID|reference| |18| | |
|`StartDateTime`|Start Date Time|datetime| | | | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TierQuantity`|Tier Quantity|double| | |18|6|
|`TierQuantityUomId`|Unit of Measure ID|reference| |18| | |
|`TotalAmount`|Total Amount|double| | |18|6|
|`UsageEntitlementAccountId`|Usage Entitlement Account ID|reference| |18| | |
|`UsageEntitlementBucketId`|Usage Entitlement Bucket ID|reference| |18| | |
|`UsageResourceId`|Usage Resource ID|reference| |18| | |

## UsageRatableSummaryHistory

History for tracked fields of UsageRatableSummary.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Usage Ratable Summary History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`UsageRatableSummaryId`|Usage Ratable Summary ID|reference| |18| | |

## UsageRatableSummaryShare

Sharing for UsageRatableSummary.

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

