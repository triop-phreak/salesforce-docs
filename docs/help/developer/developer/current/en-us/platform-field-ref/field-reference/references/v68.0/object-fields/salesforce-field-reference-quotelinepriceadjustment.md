---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f915bacddb9376eb8bc4b467404fa31012b1114f7ebed10364694f3078ad7cb6
title: QuoteLinePriceAdjustment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-quotelinepriceadjustment.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-quotelinepriceadjustment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 82835da3b158959bdfb47d0567530317a7d507d7a9101cdab41e81363a6c4a91
products:
  - Salesforce Platform
---

# QuoteLinePriceAdjustment

Indicates the calculated price adjustment that is applied to the quote line, for example, a calculated volume discount or the prorated value of a manual discount. Use the quote line price adjustment to inform potential customers about the type, value, and total amount of their discounts. This object is available in API version 56.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [QuoteLinePriceAdjustment](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_quotelinepriceadjustment.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AdjustmentAction`|Adjustment Action|picklist| |255| | |
|`AdjustmentAmountScope`|Adjustment Amount Scope|picklist| |255| | |
|`AdjustmentSource`|Adjustment Source|picklist| |255| | |
|`AdjustmentType`|Adjustment Type|picklist| |255| | |
|`AdjustmentValue`|Adjustment Value|double| | |18|2|
|`AppliedAdjustmentAmount`|Applied Adjustment Amount|currency| | |18|2|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Description`|Description|textarea| |256| | |
|`Id`|Quote Line Price Adjustment ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Quote Line Price Adjustment Name|string| |255| | |
|`PriceAdjustmentCauseId`|Price Adjustment Cause ID|reference| |18| | |
|`Priority`|Priority|int|9| | | |
|`QuoteLineItemId`|Quote Line Item ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalAmount`|Total Amount|currency| | |18|2|

