---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f7623d4e6ee2cfed862207616dbe77f0fb1aa3eb640f9a8c1b4bff7c04da3e6a
title: AdvAcctForecastAdjPeriod
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-advacctforecastadjperiod.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-advacctforecastadjperiod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 327f6a09ae45923b5986fe69eb1130537255b11d2fa65d5250902fedeb47e820
products:
  - Salesforce Platform
---

# AdvAcctForecastAdjPeriod

Represents details about the adjustment period of the advanced account forecast values.

For more information, see AdvAcctForecastAdjPeriod in the *Manufacturing Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AdjustmentDayCount`|Adjustment Day Count|int|9| | | |
|`AdvAccountForecastSetId`|Advanced Account Forecast Set ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Frequency`|Frequency|picklist| |255| | |
|`Id`|Advanced Account Forecast Adjustment Period ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ProfileId`|Profile ID|reference| |18| | |
|`StartDay`|Start Day|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

