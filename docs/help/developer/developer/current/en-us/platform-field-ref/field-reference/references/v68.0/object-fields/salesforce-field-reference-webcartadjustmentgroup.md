---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a4862dc9811f0e14cae3c5cde12515e5ef6856d43ea2bd21848837f60eb11d46
title: WebCartAdjustmentGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-webcartadjustmentgroup.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-webcartadjustmentgroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 625c0ce3aa9b16bba74136ceffcb848409ecde98fadb08e30e5a252506198891
products:
  - Salesforce Platform
---

# WebCartAdjustmentGroup

Group of price adjustments for a cart. This object is available in API version 52.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [WebCartAdjustmentGroup](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_webcartadjustmentgroup.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AdjustmentBasisReferenceId`|Coupon ID|reference| |18| | |
|`AdjustmentSource`|Adjustment Source|picklist| |255| | |
|`AdjustmentTargetType`|Target Type for the Adjustment|picklist| |255| | |
|`AdjustmentTierId`|Promotion Tier ID|reference| |18| | |
|`AdjustmentType`|Adjustment Type|picklist| |255| | |
|`AdjustmentValue`|Adjustment Value|double| | |18|2|
|`CartId`|Cart ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Description`|Description|textarea| |32000| | |
|`Id`|Cart Adjustment Group ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Cart Adjustment Group Name|string| |255| | |
|`PriceAdjustmentCauseId`|Promotion ID|reference| |18| | |
|`Priority`|Priority Order for Adjustments|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TaxAmount`|Tax Amount|currency| | |18|2|
|`TotalAmount`|Total Adjustment Amount|currency| | |18|2|
|`TotalAmountWithTax`|Total Adjustment Amount With Tax|currency| | |18|2|

