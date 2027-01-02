---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 58954601812482fbc1bbe825b4d5d1029543ab19082fd055213fb48bac51b1a0
title: FiscalYearSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-fiscalyearsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-fiscalyearsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 195ac8334f2e43ffb08a6f4a21597d073b207f645fd8837aea563eccd016ee92
products:
  - Salesforce Platform
---

# FiscalYearSettings

Settings to define a custom or standard fiscal year for your organization. This object has a parent-child relationship with the Period object.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [FiscalYearSettings](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_fiscalyearsettings.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Description`|Description|string| |255| | |
|`EndDate`|End Date|date| | | | |
|`Id`|Fiscal Year Settings ID|id| |18| | |
|`IsStandardYear`|Is Standard Year|boolean| | | | |
|`Name`|Name|string| |80| | |
|`PeriodId`|Period ID|reference| |18| | |
|`PeriodLabelScheme`|Period Name Scheme|picklist| |40| | |
|`PeriodPrefix`|Period Prefix|picklist| |255| | |
|`QuarterLabelScheme`|Quarter Name Scheme|picklist| |40| | |
|`QuarterPrefix`|Quarter Prefix|picklist| |255| | |
|`StartDate`|Start Date|date| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`WeekLabelScheme`|Week Name Scheme|picklist| |40| | |
|`WeekStartDay`|Week Start Day|int|9| | | |
|`YearType`|Year Type|picklist| |40| | |

