---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ee0dbe60efb225cabeb72ff1b41c2db39b206963fe3a0873cdebf5d28d52486a
title: CartDeliveryGroupMethodAdj
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-cartdeliverygroupmethodadj.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-cartdeliverygroupmethodadj.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff2de49b0a4dfb7fe2f52ddcd35dc1f3204bd5f03f3dee31ad2ec7126a5cc32d
products:
  - Salesforce Platform
---

# CartDeliveryGroupMethodAdj

Represents the shipping promotion discount for a shipping method. This object is available in API version 60.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [CartDeliveryGroupMethodAdj](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_cartdeliverygroupmethodadj.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AdjustmentAmount`|Adjustment Amount|currency| | |18|2|
|`AdjustmentBasisReferenceId`|Coupon ID|reference| |18| | |
|`AdjustmentType`|Adjustment Type|picklist| |255| | |
|`AdjustmentValue`|Adjustment Value|double| | |18|0|
|`CartDeliveryGroupMethodId`|Cart Delivery Group Method ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|Cart Delivery Group Method Adjustment ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Cart Delivery Group Method Adjustment Name|string| |255| | |
|`PriceAdjustmentCauseId`|Promotion ID|reference| |18| | |
|`Priority`|Priority|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

