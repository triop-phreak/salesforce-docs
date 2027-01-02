---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8762c846990db468e6bb5c321e662142f0d55468a2e4e9c490591708a028ee1b
title: CurrencyType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-currencytype.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-currencytype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1740aaeb6b217b70baac5e2a1dddc48741176472e9ee6eed0f7222d1c2dd6917
products:
  - Salesforce Platform
---

# CurrencyType

Represents the currencies used by an organization for which the multicurrency feature is enabled.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [CurrencyType](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_currencytype.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ConversionRate`|Conversion Rate|double| | |18|6|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DecimalPlaces`|Decimal Places|int|9| | | |
|`Id`|Currency Type ID|id| |18| | |
|`IsActive`|Active|boolean| | | | |
|`IsCorporate`|Corporate Currency|boolean| | | | |
|`IsoCode`|Currency ISO Code|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

