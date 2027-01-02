---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cd224fce14a79b1653bb28018415cd64a377a8befcdf6bccd7e6df559cbb2629
title: ProcessInstanceStep
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-processinstancestep.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-processinstancestep.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dfa4608d36e4e84096ed21a478bc19f20ee4a8ed98a4a2ee16f805daef991f8b
products:
  - Salesforce Platform
---

# ProcessInstanceStep

Represents one work item in an approval process (ProcessInstance).

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ProcessInstanceStep](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_processinstancestep.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActorId`|Actor ID|reference| |18| | |
|`Comments`|Comments|string| |4000| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ElapsedTimeInDays`|Elapsed Time in Days|double| | |18|0|
|`ElapsedTimeInHours`|Elapsed Time in Hours|double| | |7|2|
|`ElapsedTimeInMinutes`|Elapsed Time in Minutes|double| | |8|0|
|`Id`|Process Instance Step ID|id| |18| | |
|`OriginalActorId`|Original Actor ID|reference| |18| | |
|`ProcessInstanceId`|Process Instance ID|reference| |18| | |
|`StepNodeId`|Process Node ID|reference| |18| | |
|`StepStatus`|Step Status|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

