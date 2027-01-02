---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aefadfb33bc22856b73a660a091f8933f3309b708f2efbe426aa4abf9b2fa184
title: Period
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-period.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-period.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7bc87fe1fa2e1f9aa69d4bdef62aa13b053081fa6747f39df1d6b3b22a0db0fe
products:
  - Salesforce Platform
---

# Period

Represents a fiscal period defined in FiscalYearSettings.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [Period](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_period.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`EndDate`|End Date|date| | | | |
|`FiscalYearSettingsId`|Fiscal Year Settings ID|reference| |18| | |
|`FullyQualifiedLabel`|Fully Qualified Label|string| |80| | |
|`Id`|Period ID|id| |18| | |
|`IsForecastPeriod`|Is Forecast Period|boolean| | | | |
|`Number`|Number|int|9| | | |
|`PeriodLabel`|Period Name|picklist| |255| | |
|`QuarterLabel`|Quarter Name|picklist| |255| | |
|`StartDate`|Start Date|date| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Type|picklist| |40| | |

