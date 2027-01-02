---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7c776799fac502126bdca303007a5185568444f776e60c5d27d5f0bc8c867f79
title: OrderItemTaxLineItemSummary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-orderitemtaxlineitemsummary.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-orderitemtaxlineitemsummary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5739ca51c6d321fc9cfba0ae6dfb0a85f14e7f5842b9c2556c1a2cffcc3db61c
products:
  - Salesforce Platform
---

# OrderItemTaxLineItemSummary

Represents the current tax on an OrderItemSummary or OrderItemAdjustmentLineSummary. Corresponds to one or more order item tax line items, consisting of an original object and any change objects applicable to it. This object is available in API version 48.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [OrderItemTaxLineItemSummary](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_orderitemtaxlineitemsummary.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Amount`|Amount|currency| | |18|2|
|`CalculationReferenceNumber`|Calculation Reference Number|string| |80| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Description`|Description|textarea| |1000| | |
|`Id`|Order Product Tax Line Item Summary ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OrderItemAdjustmentLineSummaryId`|Order Product Adjustment Line Item Summary ID|reference| |18| | |
|`OrderItemSummaryId`|Order Product Summary ID|reference| |18| | |
|`OrderSummaryId`|Order Summary ID|reference| |18| | |
|`OriginalOrderItemTaxLineItemId`|Order Product Tax Line Item ID|reference| |18| | |
|`Rate`|Rate|percent| | |5|2|
|`ReferenceNumber`|Reference Number|string| |80| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TaxEffectiveDate`|Tax Effective Date|date| | | | |
|`TransactionReferenceNumber`|Transaction Reference Number|string| |80| | |
|`Type`|Type|picklist| |255| | |

## OrderItemTaxLineItemSummaryFeed

Feed tracking for OrderItemTaxLineItemSummary.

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

