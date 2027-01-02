---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bdbe2369cce8ee8bd06c1f588e5f6dde0f3220ea1be09967a32a66b4b0cb4267
title: DatedConversionRate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-datedconversionrate.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-datedconversionrate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 786005d6daff927681e15358064cbabf8d0f644ea28efc4a9ab0dc1f2be14f44
products:
  - Salesforce Platform
---

# DatedConversionRate

Represents the dated exchange rates used by an organization for which the multicurrency and the effective dated currency features are enabled.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [DatedConversionRate](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_datedconversionrate.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ConversionRate`|Exchange Rate|double| | |18|6|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|DatedConversion Rate ID|id| |18| | |
|`IsoCode`|Currency Code|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`NextStartDate`|Next Start Date|date| | | | |
|`StartDate`|Date|date| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

