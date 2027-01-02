---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2101db2906833c38b91216bad115c33bae5aad4cc4fce40822fae1b3d5966835
title: QuoteLineRelationship
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-quotelinerelationship.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-quotelinerelationship.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e7a8b961e08f7d18a057655385de477181ff218474a685dc70030721b0b3b9c
products:
  - Salesforce Platform
---

# QuoteLineRelationship

Describes the relationship between quote line items, such as items in a bundle. When you create a QuoteLineRelationship object, it’s immutable: it can’t be edited or removed. This object is available in API version 58.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [QuoteLineRelationship](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_quotelinerelationship.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AssociatedQuantScaleMethod`|Associated Quantity Scale Method|picklist| |255| | |
|`AssociatedQuoteLineId`|Quote Line Item ID|reference| |18| | |
|`AssociatedQuoteLinePricing`|Associated Quote Line Item Pricing|picklist| |255| | |
|`AssociatedQuoteLineRole`|Associated Quote Line Item Role|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Quote Line Relationship ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsPriceInclusive`|Is Price Inclusive|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MainQuoteLineId`|Quote Line Item ID|reference| |18| | |
|`MainQuoteLineRole`|Main Quote Line Item Role|picklist| |255| | |
|`Name`|Quote Line Relationship Name|string| |255| | |
|`ProductRelatedComponentId`|Product Related Component ID|reference| |18| | |
|`ProductRelationshipTypeId`|Product Relationship Type ID|reference| |18| | |
|`QuoteId`|Quote ID|reference| |18| | |
|`RootQuoteLineId`|Quote Line Item ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## QuoteLineRelationshipFeed

Feed tracking for QuoteLineRelationship.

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

## QuoteLineRelationshipHistory

History for tracked fields of QuoteLineRelationship.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Quote Line Relationship History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`QuoteLineRelationshipId`|Quote Line Relationship ID|reference| |18| | |

