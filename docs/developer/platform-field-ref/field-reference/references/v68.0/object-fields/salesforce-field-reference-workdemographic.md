---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9c48bef5a9460953c90ad070a4c1773e9bca57a48c37111478560b3a728accfe
title: WorkDemographic
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-workdemographic.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-workdemographic.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ef3069947edbc8b126f989a51fbf19902e1b87bd5b138080baf693ac05828b1c
products:
  - Salesforce Platform
---

# WorkDemographic

Represents the field values used to specify slices in the workload forecasting and capacity planning. This object is available in API version 49.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [WorkDemographic](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_workdemographic.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Channel`|Channel|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CustomWorkType`|Custom Work Type|string| |255| | |
|`GroupIdentifier`|Group Id|string| |255| | |
|`HistoricalWorkloadId`|Workload ID|reference| |18| | |
|`Id`|Work Demographic ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`JobProfileId`|Job Profile ID|reference| |18| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Region`|Region|string| |255| | |
|`ServiceTerritoryId`|Territory ID|reference| |18| | |
|`SkillSet`|Skill Set|string| |255| | |
|`SkillSetIdentifierId`|Skill Set Identifier ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

