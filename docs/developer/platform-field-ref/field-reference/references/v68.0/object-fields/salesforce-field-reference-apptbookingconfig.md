---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1012dde08f84e5ba79bd498612b59f4282ad6c4826847bad10903d94647db9fa
title: ApptBookingConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-apptbookingconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-apptbookingconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6ca0d9a6e5d1c8f1f3a8d36f3f132c33a22706f808397a620182e26367c64fa0
products:
  - Salesforce Platform
---

# ApptBookingConfig

Represents a collection of fields to set up appointment scheduling.

For more information, see ApptBookingConfig in the *Salesforce Health Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApexClassId`|Class ID|reference| |18| | |
|`AssignedProviderRole`|Assigned Provider Role|string| |80| | |
|`AttendanceThresholdPct`|Attendance Threshold Percent|double| | |18|1|
|`BestTimeSlotsDefinition`|Best Time Slots Definition|string| |18| | |
|`CanCreateDuplicateRecord`|Create Duplicate Patient Record|boolean| | | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Name|string| |80| | |
|`Id`|Intelligent Appointment Management Configuration ID|id| |18| | |
|`IsActive`|Is Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsSingleSourceSystem`|Use Single Source System|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`NamedCredentialId`|Named Credential ID|reference| |18| | |
|`ServiceApptRecordTypeName`|Service Appointment Record Type Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

