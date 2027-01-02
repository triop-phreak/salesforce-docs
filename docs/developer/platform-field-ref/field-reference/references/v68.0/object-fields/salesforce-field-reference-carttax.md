---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f896ecd6033db3f0ff3b8b48f780c8cae86f5483a24617898a685d1ffcd25095
title: CartTax
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-carttax.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-carttax.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 40502619ff4c24bdefdf31978ad953b04456eccf36213ecf1f92b9725d62367e
products:
  - Salesforce Platform
---

# CartTax

Represents taxes for a line item in a WebCart that’s active in a store built with B2B Commerce or D2C Commerce. This object is available in API version 49.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [CartTax](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_carttax.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AdjustmentTargetType`|Target Type for the Adjustment|picklist| |255| | |
|`Amount`|Amount|currency| | |18|2|
|`CartId`|Cart ID|reference| |18| | |
|`CartItemId`|Cart Item ID|reference| |18| | |
|`CartItemPriceAdjustmentId`|Cart Item Price Adjustment ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Description`|Description|textarea| |2000| | |
|`Id`|Cart Tax ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Cart Tax Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TaxCalculationDate`|Tax Calculation Date|date| | | | |
|`TaxRate`|Tax Rate|percent| | |5|2|
|`TaxType`|Tax Type|picklist| |255| | |

