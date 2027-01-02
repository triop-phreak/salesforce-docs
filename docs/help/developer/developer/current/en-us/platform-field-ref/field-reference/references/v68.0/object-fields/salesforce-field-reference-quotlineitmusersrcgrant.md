---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8c47efcac9420d020871911f6af2a9dbce378fbc38f2dbf1abded945c2dd44b7
title: QuotLineItmUseRsrcGrant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-quotlineitmusersrcgrant.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-quotlineitmusersrcgrant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8e1edb1a9f049f7329153158697717226e990ca171b139ef512ecdffeca2079d
products:
  - Salesforce Platform
---

# QuotLineItmUseRsrcGrant

Represents the negotiated grants for the usage resource that's associated with the usage product added in the quote line item. This object is available in API version 65.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see QuotLineItmUseRsrcGrant in the *Transaction Management Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`GrantQuantity`|Grant Quantity|double| | |18|6|
|`GrantType`|Type|picklist| |255| | |
|`Id`|Quote Line Item Usage Resource Grant ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`ProductUsageGrantId`|Product Usage Grant ID|reference| |18| | |
|`QuoteLineItemId`|Quote Line Item ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TokenResourceId`|Usage Resource ID|reference| |18| | |
|`UsageGrantRefreshPolicyId`|Usage Grant Refresh Policy ID|reference| |18| | |
|`UsageGrantRolloverPolicyId`|Usage Grant Rollover Policy ID|reference| |18| | |
|`UsageResourceId`|Usage Resource ID|reference| |18| | |
|`ValidityPeriodTerm`|Validity Period Term|int|9| | | |
|`ValidityPeriodUnit`|Validity Period Unit|picklist| |255| | |

## QuotLineItmUseRsrcGrantFeed

Feed tracking for QuotLineItmUseRsrcGrant.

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

## QuotLineItmUseRsrcGrantHistory

History for tracked fields of QuotLineItmUseRsrcGrant.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Quote Line Item Usage Resource Grant History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`QuotLineItmUseRsrcGrantId`|Quote Line Item Usage Resource Grant ID|reference| |18| | |

