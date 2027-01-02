---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 97aaaefabfa245ec5742f1420cca77f54d2e60168b417d06925695a9ecb77d2f
title: WorkforceCapacityUnit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-workforcecapacityunit.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-workforcecapacityunit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d1784415ed50d2b1c2019abb16ace5938b65350a4421ac87ac05670e2b8404c5
products:
  - Salesforce Platform
---

# WorkforceCapacityUnit

Represents the number of resources allocated or needed for a specific set of work items at a timestamp within a specific duration. This object is available in API version 51.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [WorkforceCapacityUnit](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_workforcecapacityunit.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AssignedMaxCount`|Assigned Max Count|double| | |9|1|
|`AssignedTotalCount`|Assigned Total Count|double| | |9|1|
|`AvailableMaxCount`|Available Max Count|double| | |9|1|
|`AvailableTotalCount`|Available Total Count|double| | |9|1|
|`Capacity`|Capacity|double| | |18|0|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DateTime`|Date Time|datetime| | | | |
|`FeatureType`|Feature Type|picklist| |255| | |
|`Id`|Work Capacity Unit ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsOmni`|Is Omni|boolean| | | | |
|`IsShiftTemplateNonStandard`|Shift Template Is Non-Standard|boolean| | | | |
|`JobProfileName`|Name of the Job Profile|string| |200| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MaxCount`|Max Count|int|9| | | |
|`MeasureUnit`|Time Interval|picklist| |255| | |
|`OriginalTotalCount`|Original Total Count|int|9| | | |
|`ResourceGap`|Resource Gap|int|9| | | |
|`ServiceTerritoryName`|Name of the Service Territory|string| |200| | |
|`ShiftTemplateDuration`|Shift Template Duration|double| | |18|0|
|`ShiftTemplateDurationType`|Shift Template Duration Type|picklist| |255| | |
|`ShiftTemplateId`|Shift Template ID|reference| |18| | |
|`ShiftTemplateJobProfile`|Shift Template Job Profile|string| |50| | |
|`ShiftTemplateName`|Shift Template Name|string| |50| | |
|`ShiftTemplateStartTime`|Shift Template Start Time|time| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalCount`|Total Count|int|9| | | |
|`WorkDemographicId`|Work Demographic ID|reference| |18| | |
|`WorkforceCapacityId`|Workforce Capacity ID|reference| |18| | |

