---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc8dd9518ba2d22d389ccc80181cd807ad01aa65025d82b2aed35662925c7261
title: PricingRecipeTableMapping
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-pricingrecipetablemapping.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-pricingrecipetablemapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bcc04657f8b1d07f5a6c93145bb38089e092f6c7b9527ad96daae50a15d38d59
products:
  - Salesforce Platform
---

# PricingRecipeTableMapping

Represents the mapping of pricing components of a lookup table with the chosen pricing recipe. This object is available in API version 60.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see PricingRecipeTableMapping in the *Salesforce Pricing Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`FileBasedDecisionTableName`|File Based Decision Table Name|string| |255| | |
|`Id`|Pricing Recipe Table Mapping ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsInternal`|Is Internal|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LookupTableId`|Lookup Table ID|reference| |18| | |
|`PricingComponentType`|Pricing Component Type|picklist| |255| | |
|`PricingRecipeId`|Pricing Recipe ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

