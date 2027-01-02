---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6886cbef02bc79776af6cffdc94006a8be9bbb8599512317925531c5bc722dac
title: AssetRateAdjustment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-assetrateadjustment.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-assetrateadjustment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c40cbacbc635fa052d99bb5c8d02768e19e491eb608f4ae13b14583c915f252c
products:
  - Salesforce Platform
---

# AssetRateAdjustment

Stores the tier rate adjustments for the asset rate card entries.This object is available in API version 62.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [AssetRateAdjustment](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_assetrateadjustment.htm) in the *Object Reference for the Salesforce Platform* and *Transaction Management Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AdjustmentType`|Adjustment Type|picklist| |255| | |
|`AdjustmentValue`|Adjustment Value|double| | |18|6|
|`AssetRateCardEntryId`|Asset Rate Card Entry ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|Asset Rate Adjustment ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LowerBound`|Lower Bound|double| | |18|6|
|`Name`|Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UpperBound`|Upper Bound|double| | |18|6|

