---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6ba731f7b36255b7e422c8dda5c0dadfc531a057a44891e34a46ec894185494a
title: WorkloadUnit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-workloadunit.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-workloadunit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 610cd5461f6b63f45f544d0fe888df0f9ded390652b335240f172fa97d663b91
products:
  - Salesforce Platform
---

# WorkloadUnit

Represents the number of work items and average handle time in a specific time interval. This object is available in API version 49.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [WorkloadUnit](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_workloadunit.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AverageHandleTime`|Average Handle Time|double| | |9|1|
|`Channel`|Channel|string| |200| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CustomWorkType`|Custom Work Type|string| |200| | |
|`DateTime`|Date Time|datetime| | | | |
|`FeatureType`|Feature Type|picklist| |255| | |
|`Id`|Workload Unit ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsOmni`|Is Omni|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MeasureUnit`|Time Interval|picklist| |255| | |
|`Region`|Region|string| |200| | |
|`SkillSet`|Skill Set|string| |200| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalCount`|Total Count|int|9| | | |
|`WorkDemographicId`|Work Demographic ID|reference| |18| | |
|`WorkloadId`|Workload ID|reference| |18| | |
|`WorkloadType`|Workload Type|picklist| |255| | |

