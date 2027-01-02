---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8314d0764a19faca676e1b8faa902996145f6917a7dde4d18d157e383f23a0a0
title: FulfillmentOrderItemTax
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-fulfillmentorderitemtax.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-fulfillmentorderitemtax.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 64a4fb02f1996c0a85172b980b76b8f87c145f22f64a89e36a308dea0cbaaf42
products:
  - Salesforce Platform
---

# FulfillmentOrderItemTax

Represents the tax on a FulfillmentOrderLineItem or FulfillmentOrderItemAdjustment. Corresponds to an OrderItemTaxLineItemSummary. This object is available in API version 48.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [FulfillmentOrderItemTax](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_fulfillmentorderitemtax.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Amount`|Amount|currency| | |18|2|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Description`|Description|textarea| |2000| | |
|`FulfillmentOrderId`|Fulfillment Order ID|reference| |18| | |
|`FulfillmentOrderItemAdjustId`|Fulfillment Order Item Adjustment ID|reference| |18| | |
|`FulfillmentOrderItemTaxNumber`|Name|string| |255| | |
|`FulfillmentOrderLineItemId`|Fulfillment Order Product ID|reference| |18| | |
|`Id`|Fulfillment Order Item Tax ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`OrderItemTaxLineItemSummaryId`|Order Product Tax Line Item Summary ID|reference| |18| | |
|`Rate`|Rate|percent| | |5|2|
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TaxEffectiveDate`|Tax Effective Date|date| | | | |
|`Type`|Type|picklist| |255| | |

## FulfillmentOrderItemTaxFeed

Feed tracking for FulfillmentOrderItemTax.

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

