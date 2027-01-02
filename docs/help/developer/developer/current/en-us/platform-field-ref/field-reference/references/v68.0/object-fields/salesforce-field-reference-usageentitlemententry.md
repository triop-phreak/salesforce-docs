---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f003e1ccab779c8cced2a7671bf105afcf17d2f59527a1c645d4f7e8a5a31938
title: UsageEntitlementEntry
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-usageentitlemententry.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-usageentitlemententry.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0173d4dcc714496baa4735bc54c6cb4a2f49f53ff856bf6d753bf2119502b80e
products:
  - Salesforce Platform
---

# UsageEntitlementEntry

Represents the usage entitlement details, such as the usage consumption, rollovers, and details of expired units for each tenure. This object is available in API version 63.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see UsageEntitlementEntry in the *Usage Management Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ClosingBalance`|Closing Balance|double| | |18|6|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EffectiveEndDateTime`|Effective End Date Time|datetime| | | | |
|`EffectiveStartDateTime`|Effective Start Date Time|datetime| | | | |
|`EntitlementBucketId`|Entitlement Bucket ID|reference| |18| | |
|`Id`|Usage Entitlement Entry ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OpeningBalance`|Opening Balance|double| | |18|6|
|`ParentEntitlementBucketId`|Parent Entitlement Bucket ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TransactionDate`|Transaction Date|datetime| | | | |
|`TransactionQuantity`|Transaction Quantity|double| | |18|6|
|`TransactionReason`|Transaction Reason|picklist| |255| | |
|`TransactionType`|Transaction Type|picklist| |255| | |
|`TransactionUsageEntitlementId`|Transaction Usage Entitlement ID|reference| |18| | |
|`TransactionalBucketId`|Transactional Bucket ID|reference| |18| | |
|`UomId`|Unit of Measure ID|reference| |18| | |
|`UsageSummaryId`|Usage Summary ID|reference| |18| | |

## UsageEntitlementEntryFeed

Feed tracking for UsageEntitlementEntry.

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
|`NetworkScope`|Network Scope|picklist| |40| | |
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |
|`Visibility`|Visibility|picklist| |40| | |

## UsageEntitlementEntryHistory

History for tracked fields of UsageEntitlementEntry.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Usage Entitlement Entry History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`UsageEntitlementEntryId`|Usage Entitlement Entry ID|reference| |18| | |

