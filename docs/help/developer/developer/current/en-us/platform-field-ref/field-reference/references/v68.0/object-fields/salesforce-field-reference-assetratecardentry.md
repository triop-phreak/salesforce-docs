---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1ca903e8191a538e31afb60517efbc4e0379954833c47567dd26e8dbb66add4f
title: AssetRateCardEntry
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-assetratecardentry.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-assetratecardentry.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 41d68470dfb049cb77e2b3548c1aef089acdf9afe3510321046b5cce1016d892
products:
  - Salesforce Platform
---

# AssetRateCardEntry

Stores the negotiated rate card entries that are associated with an asset in Revenue Cloud. This object is available in API version 62.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [AssetRateCardEntry](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_assetratecardentry.htm) in the *Object Reference for the Salesforce Platform* and *Transaction Management Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AssetId`|Asset ID|reference| |18| | |
|`BindingObjectFormula`|Binding Object Formula|string| |18| | |
|`BindingObjectId`|Binding Object ID|reference| |18| | |
|`BindingObjectRateOrder`|Binding Object Rate Order|double| | |18|6|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`EndDate`|End Date|datetime| | | | |
|`Id`|Asset Rate Card Entry ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`NegotiatedRate`|Negotiated Rate|double| | |18|6|
|`RateCardEntryId`|Rate Card Entry ID|reference| |18| | |
|`RateCardId`|Rate Card ID|reference| |18| | |
|`RateUnitOfMeasureId`|Unit of Measure ID|reference| |18| | |
|`StartDate`|Start Date|datetime| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UsageResourceId`|Usage Resource ID|reference| |18| | |

