---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c40374186a51255ef1f90719ee39d0b38488e5ac1112fc6269cac483050666b5
title: AppointmentAssignmentPolicy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-appointmentassignmentpolicy.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-appointmentassignmentpolicy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3314325d39245cf79f1e8604ae9f25e7456c1a1cd727c47612616c97edb606e4
products:
  - Salesforce Platform
---

# AppointmentAssignmentPolicy

Stores information about resource assignment rules. This object is available in API version 52.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [AppointmentAssignmentPolicy](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_appointmentassignmentpolicy.htm) in the *Object Reference for the Salesforce Platform* and *Salesforce Scheduler Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Developer Name|string| |80| | |
|`Id`|Appointment Assignment Policy ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Name|string| |80| | |
|`PolicyApplicableDuration`|Utilization Calculation Frequency|picklist| |255| | |
|`PolicyType`|Policy Type|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UtilizationFactor`|Utilization Count Type|picklist| |255| | |

