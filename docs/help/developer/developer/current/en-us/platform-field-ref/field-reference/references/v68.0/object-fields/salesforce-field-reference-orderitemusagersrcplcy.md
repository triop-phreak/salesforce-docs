---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c0862fd62c297e23da0024937772a87749a3c93cfc094e5f36df8edd2bc5c2b7
title: OrderItemUsageRsrcPlcy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-orderitemusagersrcplcy.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-orderitemusagersrcplcy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ef338631da542c8564c901ea17f166ad05344a24b030c7e21e54cb9552b33e8c
products:
  - Salesforce Platform
---

# OrderItemUsageRsrcPlcy

Represents the policies that are used for the usage resource that's associated with the usage product added in the order item. This object is available in API version 65.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see OrderItemUsageRsrcPlcy in the *Transaction Management Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DrawdownOrder`|Drawdown Order|picklist| |255| | |
|`Id`|Order Product Usage Resource Policy ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OrderItemId`|Order Product ID|reference| |18| | |
|`ProductUsageResourcePolicyId`|Product Usage Resource Policy ID|reference| |18| | |
|`RatingFrequencyPolicyId`|Rating Frequency Policy ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UsageAggregationPolicyId`|Usage Aggregation Policy ID|reference| |18| | |
|`UsageCommitmentPolicyId`|Usage Commitment Policy ID|reference| |18| | |
|`UsageOveragePolicyId`|Usage Overage Policy ID|reference| |18| | |
|`UsageResourceId`|Usage Resource ID|reference| |18| | |

## OrderItemUsageRsrcPlcyFeed

Feed tracking for OrderItemUsageRsrcPlcy.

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

## OrderItemUsageRsrcPlcyHistory

History for tracked fields of OrderItemUsageRsrcPlcy.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Order Product Usage Resource Policy History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`OrderItemUsageRsrcPlcyId`|Order Product Usage Resource Policy ID|reference| |18| | |

