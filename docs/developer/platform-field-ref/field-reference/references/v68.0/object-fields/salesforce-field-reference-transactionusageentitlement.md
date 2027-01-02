---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ebec2791517730d21488c58e0d88f88f85f38b10ea0edf3c151061dccc6d6ed9
title: TransactionUsageEntitlement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-transactionusageentitlement.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-transactionusageentitlement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: db320b217afc49820f7283aa0c53ed84c74e89f4e1ba877f812cc8852903aacf
products:
  - Salesforce Platform
---

# TransactionUsageEntitlement

Represents the details of each usage entitlement that's granted with the purchased sellable product, such as quantity and date when the entitlements were granted. This object is available in API version 63.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see TransactionUsageEntitlement in the *Usage Management Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`ActionType`|Action Type|picklist| |255| | |
|`AssetId`|Asset ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EffectiveEndDateTime`|Effective End Date Time|datetime| | | | |
|`EffectiveStartDateTime`|Effective Start Date Time|datetime| | | | |
|`EntitlementProcessingStatus`|Entitlement Processing Status|picklist| |255| | |
|`EntitlementQuantity`|Entitlement Quantity|double| | |18|6|
|`EntitlementUomClassId`|Unit of Measure Class ID|reference| |18| | |
|`EntitlementUomId`|Unit of Measure ID|reference| |18| | |
|`ExternalOrderItem`|External Order Item|string| |40| | |
|`GrantBindingTargetId`|Grant Binding Target ID|reference| |18| | |
|`GrantType`|Grant Type|picklist| |255| | |
|`Id`|Transaction Usage Entitlement ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`NetQuantity`|Net Quantity|double| | |18|6|
|`OrderItemId`|Order Item ID|reference| |18| | |
|`OriginalEndDate`|Sell Operation End Date|datetime| | | | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PricebookEntryId`|Price Book Entry ID|reference| |18| | |
|`ProductId`|Product ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TokenResourceId`|Usage Resource ID|reference| |18| | |
|`TransactionQuantity`|Transaction Quantity|double| | |18|6|
|`UsageGrantRefreshPolicyId`|Usage Grant Refresh Policy ID|reference| |18| | |
|`UsageGrantRolloverPolicyId`|Usage Grant Rollover Policy ID|reference| |18| | |
|`UsageModelType`|Usage Model Type|picklist| |255| | |
|`UsageResourceId`|Usage Resource ID|reference| |18| | |
|`ValidityPeriodTerm`|Validity Period Term|int|9| | | |
|`ValidityPeriodUnit`|Validity Period Unit|picklist| |255| | |

## TransactionUsageEntitlementFeed

Feed tracking for TransactionUsageEntitlement.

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

## TransactionUsageEntitlementHistory

History for tracked fields of TransactionUsageEntitlement.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Transaction Usage Entitlement History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`TransactionUsageEntitlementId`|Transaction Usage Entitlement ID|reference| |18| | |

## TransactionUsageEntitlementShare

Sharing for TransactionUsageEntitlement.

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

