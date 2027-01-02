---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ab5e5f7aa9cbd0dfadf54bf70ea46e39d9ef84ae85a8e14954f24a5955649d1c
title: ObjectMilestonePauseTime
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-objectmilestonepausetime.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-objectmilestonepausetime.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 59b527a493aafc6a1bdc38757eb29f5c4069a8973f2d40da1478c7e34570fcea
products:
  - Salesforce Platform
---

# ObjectMilestonePauseTime

Represents the details related to the duration, start and end times of when users pause and resume milestones for a specific object. This object is available in API version 65.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ObjectMilestonePauseTime in the *Agentforce IT Service Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`EntityMilestoneId`|Object Milestone ID|reference| |18| | |
|`Id`|Milestone Pause Time Item ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Object Milestone Name|string| |255| | |
|`PauseDurationInSecs`|Pause Duration In Secs|int|9| | | |
|`PauseEndTime`|Pause End Time|datetime| | | | |
|`PauseStartTime`|Pause Start Time|datetime| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

