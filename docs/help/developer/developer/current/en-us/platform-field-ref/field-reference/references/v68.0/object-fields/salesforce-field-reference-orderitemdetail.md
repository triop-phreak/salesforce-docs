---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aeecd0a1d48be13fb422d9d81469e2e4e2ee4564dfa664bdf8dd22e6e955acbc
title: OrderItemDetail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-orderitemdetail.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-orderitemdetail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9aa1b57c6c68bfbd57a5b4ba631c84d2d85ba479ca8b26451c876ddfdca3e340
products:
  - Salesforce Platform
---

# OrderItemDetail

Represents the breakdown details of an order product. generates these records to capture pricing and quantity changes, such as negative quantity reductions, early renewals, derived pricing or repricing during an amendment, and bundle or product attribute reconfigurations. This object is available in API version 60.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see OrderItemDetail in the *Transaction Management Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BillingReference`|Billing Reference|string| |80| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`EffectiveFrom`|Start Date|datetime| | | | |
|`EffectiveTo`|End Date|datetime| | | | |
|`Id`|Order Product Detail ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LineNumber`|Line Number|int|9| | | |
|`Name`|Name|string| |255| | |
|`NetUnitPrice`|Net Unit Price|currency| | |18|2|
|`OrderItemId`|Order Product ID|reference| |18| | |
|`PriceWaterfallIdentifier`|Price Waterfall Identifier|string| |80| | |
|`Quantity`|Quantity|double| | |12|2|
|`ReferenceDate`|Reference Date|date| | | | |
|`ReferenceNumber`|Reference Number|string| |80| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalLineAmount`|Product Subtotal|currency| | |18|2|
|`TotalPrice`|Total Price|currency| | |18|2|
|`UnitPrice`|Unit Price|currency| | |18|2|

## OrderItemDetailFeed

Feed tracking for OrderItemDetail.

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

## OrderItemDetailHistory

History for tracked fields of OrderItemDetail.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Order Product Detail History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`OrderItemDetailId`|Order Product Detail ID|reference| |18| | |

