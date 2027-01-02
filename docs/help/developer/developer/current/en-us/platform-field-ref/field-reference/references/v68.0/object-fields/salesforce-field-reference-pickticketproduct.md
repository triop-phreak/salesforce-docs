---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b11e7823525960c9179aa9eab5cb3bb97716b6d5df3cb1f5317d68e8c521ec5d
title: PickTicketProduct
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-pickticketproduct.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-pickticketproduct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b5805ef2eeb25f803aa6e355b56a64d0fad7e05c23a215a1fa113e543f6311ce
products:
  - Salesforce Platform
---

# PickTicketProduct

Represents a quantity of a product to be picked as part of a PickTicket. It can include quantities for multiple FulfillmentOrders.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [PickTicketProduct](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_pickticketproduct.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|Pick Ticket Product ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`PickTicketId`|Pick Ticket ID|reference| |18| | |
|`PickTicketProductNumber`|Pick Ticket Product Number|string| |255| | |
|`PickedQuantity`|Picked Quantity|double| | |18|0|
|`Product2Id`|Product ID|reference| |18| | |
|`ProductCode`|Product Code|string| |255| | |
|`Quantity`|Quantity|double| | |18|0|
|`RejectReason`|Reject Reason|picklist| |40| | |
|`RejectedQuantity`|Rejected Quantity|double| | |18|0|
|`StockKeepingUnit`|Product SKU|string| |180| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## PickTicketProductFeed

Feed tracking for PickTicketProduct.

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
|`LinkUrl`|Link Url|url| |1000| | |
|`NetworkScope`|Network Scope|picklist| |40| | |
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |
|`Visibility`|Visibility|picklist| |40| | |

