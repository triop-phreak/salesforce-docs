---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 369ed44765a6f545895b7bf6ff074d624a4df8f7a8153345a90453be55d3b472
title: ProductUsageGrant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-productusagegrant.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-productusagegrant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0073a82472067605b903ae833ccbf93112b60017cc10e82bd7634b695023d1d2
products:
  - Salesforce Platform
---

# ProductUsageGrant

Represents the details of a grant associated with a resource, product, or service, such as the purchased quantity, renewal and rollover policy, and validity of the grant. This object is available in API version 62.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ProductUsageGrant in the *Usage Management Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DrawdownOrder`|Drawdown Order|picklist| |255| | |
|`EffectiveEndDate`|Effective End Date|datetime| | | | |
|`EffectiveStartDate`|Effective Start Date|datetime| | | | |
|`Id`|Product Usage Grant ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Label`|Label|string| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ProductId`|Product ID|reference| |18| | |
|`ProductSellingModelId`|Product Selling Model ID|reference| |18| | |
|`ProductUsageGrantNum`|Name|string| |255| | |
|`ProductUsageResourceId`|Product Usage Resource ID|reference| |18| | |
|`Quantity`|Quantity|double| | |18|2|
|`RenewalPolicyId`|Usage Grant Refresh Policy ID|reference| |18| | |
|`RolloverPolicyId`|Usage Grant Rollover Policy ID|reference| |18| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Type|picklist| |255| | |
|`UnitOfMeasureClassId`|Unit of Measure Class ID|reference| |18| | |
|`UnitOfMeasureId`|Unit of Measure ID|reference| |18| | |
|`UsageDefinitionProductId`|Product ID|reference| |18| | |
|`UsageModelType`|Usage Model Type|picklist| |255| | |
|`UsageRsrcId`|Usage Resource ID|reference| |18| | |
|`ValidityPeriodTerm`|Validity Period Term|int|9| | | |
|`ValidityPeriodUnit`|Validity Period Unit|picklist| |255| | |

## ProductUsageGrantFeed

Feed tracking for ProductUsageGrant.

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

## ProductUsageGrantHistory

History for tracked fields of ProductUsageGrant.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Product Usage Grant History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`ProductUsageGrantId`|Product Usage Grant ID|reference| |18| | |

## ProductUsageGrantShare

Sharing for ProductUsageGrant.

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

