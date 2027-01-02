---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 77380598891fc9df1032c7277420f23010392af690ed15abf39015b0d0f270d5
title: CartItemPriceAdjustment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-cartitempriceadjustment.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-cartitempriceadjustment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c4940b010159b54e688de2e4820be96a26baf779c2696bd77d17398c442486a3
products:
  - Salesforce Platform
---

# CartItemPriceAdjustment

Price adjustment for a cart item. This object is available in API version 52.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [CartItemPriceAdjustment](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_cartitempriceadjustment.htm) in the *Communications, Media, Energy and Utilities (CME) Developer Guide* and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AdjustmentAmountScope`|Adjustment Amount Scope|picklist| |255| | |
|`AdjustmentBasisReferenceId`|Coupon ID|reference| |18| | |
|`AdjustmentSource`|Adjustment Source|picklist| |255| | |
|`AdjustmentTargetType`|Target Type for the Adjustment|picklist| |255| | |
|`AdjustmentTierId`|Promotion Tier ID|reference| |18| | |
|`AdjustmentType`|Adjustment Type|picklist| |255| | |
|`AdjustmentValue`|Adjustment Value|double| | |18|2|
|`CartId`|Cart ID|reference| |18| | |
|`CartItemId`|Cart Item ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Description`|Description|textarea| |32000| | |
|`Id`|Cart Item Price Adjustment ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Cart Item Price Adjustment Name|string| |255| | |
|`PriceAdjustmentCauseId`|Promotion ID|reference| |18| | |
|`Priority`|Priority Order for Adjustments|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalAmount`|Total Amount|currency| | |18|2|
|`TotalGrossAmount`|Total Gross Amount|currency| | |18|2|
|`TotalNetAmount`|Total Net Amount|currency| | |18|2|
|`TotalTax`|Total Tax|currency| | |18|2|
|`WebCartAdjustmentGroupId`|Cart Adjustment Group ID|reference| |18| | |

