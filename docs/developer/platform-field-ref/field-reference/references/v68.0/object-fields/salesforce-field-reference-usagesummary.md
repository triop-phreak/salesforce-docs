---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cb9a2c52bcc10f2d3fa8fd6dd2ef68381c2ad04e602376eac2ec98ceb438b124
title: UsageSummary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-usagesummary.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-usagesummary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 52e8d2b6d62e01d7292bb56db6791b0e2861d95085fc2add1e7930c85120b7e3
products:
  - Salesforce Platform
---

# UsageSummary

Represents the aggregation of the entries in the transaction journal for a usage entitlement for a specified period. This object is available in API version 63.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see UsageSummary in the *Usage Management Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`AssetId`|Asset ID|reference| |18| | |
|`ConsumptionUnits`|Consumption Units|double| | |18|6|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DebitedUnits`|Debited Units|double| | |18|6|
|`EndDateTime`|End Date Time|datetime| | | | |
|`GrantBindingTargetId`|Binding Object ID|reference| |18| | |
|`Id`|Usage Summary ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LiableSummaryId`|Liable Summary ID|reference| |18| | |
|`Name`|Name|string| |255| | |
|`OverageUnits`|Overage Units|double| | |18|6|
|`OwnerId`|Owner ID|reference| |18| | |
|`ParentUsageSummaryId`|Usage Summary ID|reference| |18| | |
|`RatableSummaryId`|Usage Ratable Summary ID|reference| |18| | |
|`StartDateTime`|Start Date Time|datetime| | | | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UomId`|Unit of Measure ID|reference| |18| | |
|`UsageEntitlementAccountId`|Usage Entitlement Account ID|reference| |18| | |
|`UsageEntitlementBucketId`|Usage Entitlement Bucket ID|reference| |18| | |
|`UsageResourceId`|Usage Resource ID|reference| |18| | |

## UsageSummaryHistory

History for tracked fields of UsageSummary.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Usage Summary History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`UsageSummaryId`|Usage Summary ID|reference| |18| | |

## UsageSummaryShare

Sharing for UsageSummary.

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

