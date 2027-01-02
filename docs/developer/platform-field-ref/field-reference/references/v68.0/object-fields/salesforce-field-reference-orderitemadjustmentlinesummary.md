---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5c13e2c94e73c71d787aa47b0ee5b8d4e30314601e4435813518f9346e2dad8c
title: OrderItemAdjustmentLineSummary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-orderitemadjustmentlinesummary.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-orderitemadjustmentlinesummary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ad09ce423f29c53218a12c0d03333cb9c94df1b4a50736234848de9ac790af1d
products:
  - Salesforce Platform
---

# OrderItemAdjustmentLineSummary

Represents the current properties and state of price adjustments on an OrderItemSummary. Corresponds to one or more order item adjustment line item objects, consisting of an original object and any change objects applicable to it. This object is available in API version 48.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [OrderItemAdjustmentLineSummary](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_orderitemadjustmentlinesummary.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AdjustmentBasisReferenceId`|Adjustment Basis Reference ID|reference| |18| | |
|`AdjustmentCauseId`|Adjustment Cause ID|reference| |18| | |
|`AdjustmentTierId`|Promotion Tier ID|reference| |18| | |
|`Amount`|Adjustment|currency| | |18|2|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Description`|Description|textarea| |2000| | |
|`Id`|Order Product Adjustment Line Item Summary ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OrderAdjustmentGroupSummaryId`|Order Adjustment Group Summary ID|reference| |18| | |
|`OrderItemSummaryId`|Order Product Summary ID|reference| |18| | |
|`OrderSummaryId`|Order Summary ID|reference| |18| | |
|`OriginalOrderItemAdjustmentLineItemId`|Order Product Adjustment Line Item ID|reference| |18| | |
|`Priority`|Priority|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalAmtWithTax`|Adjustment with Tax|currency| | |18|2|
|`TotalTaxAmount`|Tax|currency| | |18|2|

## OrderItemAdjustmentLineSummaryFeed

Feed tracking for OrderItemAdjustmentLineSummary.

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

