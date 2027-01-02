---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b0c43473abe2b56d1a31b787fb90c67361c90065d6c015bb27993210211749a5
title: QuoteLineGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-quotelinegroup.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-quotelinegroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 552ac2d98e826b14c9529dda92344036dc50ffb971e73ef294574b0eb6f5ac46
products:
  - Salesforce Platform
---

# QuoteLineGroup

Stores the group information for line items in a quote. It also stores the aggregated line field information (subtotal). It contains a parent-child relationship to quote. This object is available in API version 61.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [QuoteLineGroup](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_quotelinegroup.htm) in the *Object Reference for the Salesforce Platform* and *Transaction Management Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Description`|Description|string| |255| | |
|`Discount`|Discount|percent| | |5|2|
|`DiscountAmount`|Discount Amount|currency| | |18|2|
|`EndDate`|End Date|date| | | | |
|`Id`|Quote Line Group ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsRamped`|Is Ramped|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Margin`|Margin|percent| | |5|2|
|`MarginAmount`|Margin Amount|currency| | |18|2|
|`Name`|Quote Line Group Name|string| |255| | |
|`ParentQuoteLineGroupId`|Quote Line Group ID|reference| |18| | |
|`QuoteId`|Quote ID|reference| |18| | |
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
|`Type`|Quote Line Group Type|picklist| |255| | |
|`UnitPriceUplift`|Unit Price Uplift|percent| | |5|2|

