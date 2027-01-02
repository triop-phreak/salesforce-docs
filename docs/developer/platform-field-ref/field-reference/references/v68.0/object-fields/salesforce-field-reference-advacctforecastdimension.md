---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7f5e6ee7fbdcb30b8b3e62f18b7bcd740c2ebfe5c439bf95a9e4b561efa04ae9
title: AdvAcctForecastDimension
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-advacctforecastdimension.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-advacctforecastdimension.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f9ea53641ee72ce0fc9bb7efe52b11b141a518a1ddefd3eb54c3916b78a39b8c
products:
  - Salesforce Platform
---

# AdvAcctForecastDimension

Represents information about the dimensions selected for an advanced account forecast set.

For more information, see AdvAcctForecastDimension in the *Manufacturing Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AdvAcctForecastDimName`|Name|string| |80| | |
|`AdvAcctForecastDimSourceId`|Advanced Account Forecast Dimension Source ID|reference| |18| | |
|`AdvAcctForecastSetId`|Advanced Account Forecast Set ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DimensionFieldName`|Custom Field Definition ID|picklist| |255| | |
|`HierarchySequenceNumber`|Hierarchy Sequence Number|int|9| | | |
|`Id`|Advanced Account Forecast Dimension ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

