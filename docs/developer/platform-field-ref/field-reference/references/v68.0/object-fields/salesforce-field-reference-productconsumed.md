---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7624bdb7343a0610fee71649c7bf2711c291ba22061f1357ed67e091867e656d
title: ProductConsumed
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-productconsumed.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-productconsumed.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: af6623988db14220f5bed715b92cf6afbc4153943ca9d3b87e8068de6f91c45a
products:
  - Salesforce Platform
---

# ProductConsumed

Represents an item from your inventory that was used to complete a work order or work order line item in field service.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ProductConsumed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_productconsumed.htm) in the *Field Service Developer Guide*, *Manufacturing Cloud Developer Guide*, and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |32000| | |
|`Discount`|Discount|percent| | |5|2|
|`Id`|Product Consumed ID|id| |18| | |
|`IsConsumed`|Consumed|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsProduct2Serialized`|Serialized|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`ListPrice`|List Price|currency| | |18|2|
|`PricebookEntryId`|Price Book Entry ID|reference| |18| | |
|`Product2Id`|Product ID|reference| |18| | |
|`ProductConsumedNumber`|Product Consumed Number|string| |255| | |
|`ProductItemId`|Product Item ID|reference| |18| | |
|`ProductName`|Product Name|string| |255| | |
|`QuantityConsumed`|Quantity Consumed|double| | |18|2|
|`QuantityUnitOfMeasure`|Quantity Unit Of Measure|picklist| |40| | |
|`Subtotal`|Subtotal|currency| | |18|2|
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalPrice`|Total Price|currency| | |18|2|
|`UnitPrice`|Unit Price|currency| | |18|2|
|`WorkOrderId`|Work Order ID|reference| |18| | |
|`WorkOrderLineItemId`|Work Order Line Item ID|reference| |18| | |

## ProductConsumedFeed

Feed tracking for ProductConsumed.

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
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |

## ProductConsumedHistory

History for tracked fields of ProductConsumed.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Product Consumed History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`ProductConsumedId`|Product Consumed ID|reference| |18| | |

