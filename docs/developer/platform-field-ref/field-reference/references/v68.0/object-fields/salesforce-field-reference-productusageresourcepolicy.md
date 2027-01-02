---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9bf076600aea4b8cf369b4043fd7cf51bc54847bedb8bec270a869f8213af7d8
title: ProductUsageResourcePolicy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-productusageresourcepolicy.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-productusageresourcepolicy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9f40c5c4399ce8bd262965c126b9d92101d441030645f92182da0c393f177918
products:
  - Salesforce Platform
---

# ProductUsageResourcePolicy

Represents the policies applicable to the usage resource when it’s associated with a sellable product. These policies are derived from the parent usage resource and can be overridden when setting up usage modeling.This object is available in API version 65 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ProductUsageResourcePolicy in the *Usage Management Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Product Usage Resource Policy ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`ProductSellingModelId`|Product Selling Model ID|reference| |18| | |
|`ProductUsageResourceId`|Product Usage Resource ID|reference| |18| | |
|`ProductUsageResourcePolicyNum`|Name|string| |255| | |
|`RatingFrequencyPolicyId`|Rating Frequency Policy ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UsageAggregationPolicyId`|Usage Aggregation Policy ID|reference| |18| | |
|`UsageCommitmentPolicyId`|Usage Commitment Policy ID|reference| |18| | |
|`UsageOveragePolicyId`|Usage Overage Policy ID|reference| |18| | |

## ProductUsageResourcePolicyFeed

Feed tracking for ProductUsageResourcePolicy.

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

## ProductUsageResourcePolicyHistory

History for tracked fields of ProductUsageResourcePolicy.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Product Usage Resource Policy History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`ProductUsageResourcePolicyId`|Product Usage Resource Policy ID|reference| |18| | |

