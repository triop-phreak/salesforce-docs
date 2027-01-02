---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ed155e913c9d88f955704a4b413e601e1fd85dfd152d6823607f3d7f7b0c4bb
title: OrderItemGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-orderitemgroup.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-orderitemgroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 203c89fee8437118205777c196546b149126865ab86060df655df82c82080878
products:
  - Salesforce Platform
---

# OrderItemGroup

Stores the group information for line items in an order. It also stores the aggregated line field information (subtotal). It contains a parent-child relationship to order. This object is available in API version 62.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [OrderItemGroup](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_orderitemgroup.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Description`|Description|string| |255| | |
|`Discount`|Discount|percent| | |5|2|
|`DiscountAmount`|Discount Amount|currency| | |18|2|
|`EndDate`|End Date|date| | | | |
|`Id`|Order Product Group ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsRamped`|Is Ramped|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Margin`|Margin|percent| | |5|2|
|`MarginAmount`|Margin Amount|currency| | |18|2|
|`Name`|Order Product Group Name|string| |255| | |
|`OrderId`|Order ID|reference| |18| | |
|`ParentOrderItemGroupId`|Order Product Group ID|reference| |18| | |
|`SegmentType`|Segment Type|picklist| |255| | |
|`SortOrder`|Sort Order|int|9| | | |
|`StartDate`|Start Date|date| | | | |
|`SummarySubtotal`|Summary Subtotal|currency| | |18|2|
|`SummaryTotalAmount`|Summary Total Amount|currency| | |18|2|
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalAdjustment`|Total Adjustment|percent| | |5|2|
|`TotalAdjustmentAmount`|Total Adjustment Amount|currency| | |18|2|
|`TotalCost`|Total Cost|currency| | |18|2|
|`TotalMargin`|Total Margin|percent| | |5|2|
|`TotalMarginAmount`|Total Margin Amount|currency| | |18|2|
|`Type`|Order Product Group Type|picklist| |255| | |
|`UnitPriceUplift`|Unit Price Uplift|percent| | |5|2|

