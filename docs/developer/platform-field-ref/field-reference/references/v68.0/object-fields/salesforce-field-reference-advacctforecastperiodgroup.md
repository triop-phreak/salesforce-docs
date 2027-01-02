---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4cd778b9354d2671646037def788c045db6ede9fee62104e58bf6400af2b9ca3
title: AdvAcctForecastPeriodGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-advacctforecastperiodgroup.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-advacctforecastperiodgroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d0314e59553c4bfd29a5c5122f9da8182692ec51f304edfd9add3bbaed8a3068
products:
  - Salesforce Platform
---

# AdvAcctForecastPeriodGroup

Represents information about advanced account forecast period records. This is the parent object of all the related advanced account forecast period records.

For more information, see AdvAcctForecastPeriodGroup in the *Manufacturing Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Name|string| |80| | |
|`ForecastPeriodGroupName`|Name|string| |80| | |
|`Id`|Advanced Account Forecast Period Group ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`StartPeriod`|Start Period|int|9| | | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

