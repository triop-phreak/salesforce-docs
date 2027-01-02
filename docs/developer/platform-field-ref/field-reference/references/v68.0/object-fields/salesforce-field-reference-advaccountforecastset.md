---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4b29dd6f58a80ac3697451ad1caad62d4358dfc0cf2cabd86885384c3fdf40fd
title: AdvAccountForecastSet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-advaccountforecastset.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-advaccountforecastset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bab84bad4b8f980dd467f95eb0c20a78da458ae5126a49c29508ab49a74f39d6
products:
  - Salesforce Platform
---

# AdvAccountForecastSet

Represents a collection of fields to set up an advanced account forecast set.

For more information, see AdvAccountForecastSet in the *Manufacturing Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountFieldName`|Custom Field Definition ID|picklist| |255| | |
|`CalculationFrequency`|Calculation Frequency|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |255| | |
|`DeveloperName`|Name|string| |80| | |
|`ForecastFactObjectName`|Custom Object Definition ID|picklist| |255| | |
|`ForecastPeriodGroupId`|Advanced Account Forecast Period Group ID|reference| |18| | |
|`ForecastQuantityFieldName`|Custom Field Definition ID|picklist| |255| | |
|`ForecastRevenueFieldName`|Custom Field Definition ID|picklist| |255| | |
|`ForecastSetFieldName`|Custom Field Definition ID|picklist| |255| | |
|`ForecastSetName`|Forecast Set Name|string| |80| | |
|`ForecastStatusFieldName`|Custom Field Definition ID|picklist| |255| | |
|`GenerationDpeDefNameId`|Batch Calculation Job Definition ID|reference| |18| | |
|`Id`|Advanced Account Forecast Set ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`PeriodFieldName`|Custom Field Definition ID|picklist| |255| | |
|`RecalculateDpeDefNameId`|Batch Calculation Job Definition ID|reference| |18| | |
|`RegenerationDpeDefNameId`|Batch Calculation Job Definition ID|reference| |18| | |
|`RolloverDpeDefNameId`|Batch Calculation Job Definition ID|reference| |18| | |
|`RolloverFrequency`|Rollover Frequency|picklist| |255| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

