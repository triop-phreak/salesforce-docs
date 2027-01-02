---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0adb474459a288b9a38624d6662a007fc3b85ecf2fb8864b05d2010f15ae3890
title: OrderItemUsageRsrcGrant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-orderitemusagersrcgrant.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-orderitemusagersrcgrant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b9e2168077b9cb997111f71ec26b17bc9b71b6bd7c082ae492ea93edc8879250
products:
  - Salesforce Platform
---

# OrderItemUsageRsrcGrant

Represents the negotiated grants for the usage resource that's associated with the usage product added in the order item. This object is available in API version 65.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see OrderItemUsageRsrcGrant in the *Transaction Management Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`GrantQuantity`|Grant Quantity|double| | |18|6|
|`GrantType`|Type|picklist| |255| | |
|`Id`|Order Product Usage Resource Grant ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OrderItemId`|Order Product ID|reference| |18| | |
|`ProductUsageGrantId`|Product Usage Grant ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TokenResourceId`|Usage Resource ID|reference| |18| | |
|`UsageGrantRefreshPolicyId`|Usage Grant Refresh Policy ID|reference| |18| | |
|`UsageGrantRolloverPolicyId`|Usage Grant Rollover Policy ID|reference| |18| | |
|`UsageResourceId`|Usage Resource ID|reference| |18| | |
|`ValidityPeriodTerm`|Validity Period Term|int|9| | | |
|`ValidityPeriodUnit`|Validity Period Unit|picklist| |255| | |

## OrderItemUsageRsrcGrantFeed

Feed tracking for OrderItemUsageRsrcGrant.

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

## OrderItemUsageRsrcGrantHistory

History for tracked fields of OrderItemUsageRsrcGrant.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Order Product Usage Resource Grant History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`OrderItemUsageRsrcGrantId`|Order Product Usage Resource Grant ID|reference| |18| | |

