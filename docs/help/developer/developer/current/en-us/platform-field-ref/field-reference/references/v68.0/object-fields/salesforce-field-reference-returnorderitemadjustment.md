---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cea434c85fc2d788a9ad5212861fe0d7545c3419e43c648b35e0d9bb84a0f961
title: ReturnOrderItemAdjustment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-returnorderitemadjustment.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-returnorderitemadjustment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 749d706ecdbf0a892ad97b94ab6cd99eab1b2d4ec73e9736542251cea822ce79
products:
  - Salesforce Platform
---

# ReturnOrderItemAdjustment

Represents a price adjustment on a return order line item. This object is available in API version 50.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ReturnOrderItemAdjustment](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_returnorderitemadjustment.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Amount`|Adjustment|currency| | |18|2|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Description`|Description|textarea| |1175| | |
|`Id`|Return Order Item Adjustment ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`OrderItemAdjustLineSummaryId`|Order Product Adjustment Line Item Summary ID|reference| |18| | |
|`ReturnOrderId`|Return Order ID|reference| |18| | |
|`ReturnOrderItemAdjustmentNumber`|Return Order Item Adjustment Number|string| |255| | |
|`ReturnOrderLineItemId`|Return Order Line Item ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalAmtWithTax`|Adjustment with Tax|currency| | |18|2|
|`TotalTaxAmount`|Tax|currency| | |18|2|

