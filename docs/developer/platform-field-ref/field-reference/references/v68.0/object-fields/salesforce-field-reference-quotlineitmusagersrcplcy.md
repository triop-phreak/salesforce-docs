---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ff03c19f35b277c51152a34a8d2b08140437df71431d61ea50653c78974f3f2d
title: QuotLineItmUsageRsrcPlcy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-quotlineitmusagersrcplcy.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-quotlineitmusagersrcplcy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bbb676c5f5b43e64b88954a5fb2cae07fe81681b498e5f17888fffb9feeb3fb1
products:
  - Salesforce Platform
---

# QuotLineItmUsageRsrcPlcy

Represents the policies that are used for the usage resource that's associated with the usage product added in the quote line item. This object is available in API version 65.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see QuotLineItmUsageRsrcPlcy in the *Transaction Management Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DrawdownOrder`|Drawdown Order|picklist| |255| | |
|`Id`|Quote Line Item Usage Resource Policy ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`ProductUsageResourcePolicyId`|Product Usage Resource Policy ID|reference| |18| | |
|`QuoteLineItemId`|Quote Line Item ID|reference| |18| | |
|`RatingFrequencyPolicyId`|Rating Frequency Policy ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UsageAggregationPolicyId`|Usage Aggregation Policy ID|reference| |18| | |
|`UsageCommitmentPolicyId`|Usage Commitment Policy ID|reference| |18| | |
|`UsageOveragePolicyId`|Usage Overage Policy ID|reference| |18| | |
|`UsageResourceId`|Usage Resource ID|reference| |18| | |

## QuotLineItmUsageRsrcPlcyFeed

Feed tracking for QuotLineItmUsageRsrcPlcy.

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

## QuotLineItmUsageRsrcPlcyHistory

History for tracked fields of QuotLineItmUsageRsrcPlcy.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Quote Line Item Usage Resource Policy History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`QuotLineItmUsageRsrcPlcyId`|Quote Line Item Usage Resource Policy ID|reference| |18| | |

