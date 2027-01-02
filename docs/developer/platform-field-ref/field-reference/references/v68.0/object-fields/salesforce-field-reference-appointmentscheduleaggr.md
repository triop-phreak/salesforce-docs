---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e4b9c5bfe8b020e44b13825e5dc57e61c8adcd01dd2d2e0bd2da83fc2193005d
title: AppointmentScheduleAggr
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-appointmentscheduleaggr.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-appointmentscheduleaggr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 333eaf657767732817f09f4bea1b92981a00e9023f153601240090fb091ea5a1
products:
  - Salesforce Platform
---

# AppointmentScheduleAggr

Records the utilization of a service resource, by date, for the Load Balancing appointment assignment policy. This object is available in API version 52.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [AppointmentScheduleAggr](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_appointmentscheduleaggr.htm) in the *Object Reference for the Salesforce Platform* and *Salesforce Scheduler Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AppointmentDate`|Appointment Date|date| | | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Appointment Schedule Aggregate ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`ResourceUtilizationCount`|Resource Utilization Count|int|9| | | |
|`ServiceResourceId`|Resource ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalResourceUtilization`|Total Resource Utilization|double| | |18|2|
|`UsageType`|Usage Type|picklist| |255| | |

