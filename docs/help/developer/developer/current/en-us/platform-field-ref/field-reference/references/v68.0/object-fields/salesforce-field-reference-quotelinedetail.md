---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d334464011f00593e021dcbfab19aa2413eb17a2a4e34f185bfab7fbf9751eba
title: QuoteLineDetail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-quotelinedetail.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-quotelinedetail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 67319f811582fde05095639ec575846d1f33e5993146692cc3f11468ab78473b
products:
  - Salesforce Platform
---

# QuoteLineDetail

Represents the breakdown details of a quote line item. generates these records to capture pricing and quantity changes, such as negative quantity reductions, early renewals, derived pricing or repricing during an amendment, and bundle or product attribute reconfigurations. This object is available in API version 60.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see QuoteLineDetail in the *Transaction Management Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BillingReference`|Billing Reference|string| |80| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`EffectiveFrom`|Start Date|datetime| | | | |
|`EffectiveTo`|End Date|datetime| | | | |
|`Id`|Quote Line Detail ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LineNumber`|Line Number|int|9| | | |
|`Name`|Name|string| |255| | |
|`NetUnitPrice`|Net Unit Price|currency| | |18|2|
|`PriceWaterfallIdentifier`|Price Waterfall Identifier|string| |80| | |
|`Quantity`|Quantity|double| | |12|2|
|`QuoteLineItemId`|Quote Line Item ID|reference| |18| | |
|`ReferenceDate`|Reference Date|date| | | | |
|`ReferenceNumber`|Reference Number|string| |80| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalLineAmount`|Total Line Amount|currency| | |18|2|
|`TotalPrice`|Total Price|currency| | |18|2|
|`UnitPrice`|Sales Price|currency| | |18|2|

## QuoteLineDetailFeed

Feed tracking for QuoteLineDetail.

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

## QuoteLineDetailHistory

History for tracked fields of QuoteLineDetail.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Quote Line Detail History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`QuoteLineDetailId`|Quote Line Detail ID|reference| |18| | |

