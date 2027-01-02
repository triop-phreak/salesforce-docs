---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6d60817717aa22aa46b9570d15da394c82751df9bcdf3c2f77ae878bec16d7ac
title: ServiceAppointmentStatus
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-serviceappointmentstatus.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-serviceappointmentstatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 155254f742a9312a8a074d311ea6f7c8f69ea8b06296a0c4edac922af644c0d5
products:
  - Salesforce Platform
---

# ServiceAppointmentStatus

Represents a possible status of a service appointment in field service.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ServiceAppointmentStatus](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_serviceappointmentstatus.htm) in the *Field Service Developer Guide* and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApiName`|API Name|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Service Appointment Status Value ID|id| |18| | |
|`IsDefault`|Is Default|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Master Label|string| |255| | |
|`SortOrder`|Sort Order|int|9| | | |
|`StatusCode`|Status Code|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

