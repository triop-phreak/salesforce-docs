---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1ebde94ad1993632ef5bc8e51b49fedd5586d32c158ebe57b9b57fa6a07c0dfd
title: FldSvcObjChg
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-fldsvcobjchg.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-fldsvcobjchg.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6ca594ebfd0e5a62d603f4be366b67f83662334190b5c45fedfe89f8ae06709a
products:
  - Salesforce Platform
---

# FldSvcObjChg

Represents a change made to one of a service appointment’s tracked fields. This object is available in API version 63.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [FldSvcObjChg](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_fldsvcobjchg.htm) in the *Field Service Developer Guide* and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Activity`|Activity|picklist| |40| | |
|`ActivityDetails`|Activity Details|string| |1000| | |
|`ActivityTimeStamp`|Activity Timestamp|datetime| | | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Field Service Object Change ID|id| |18| | |
|`IsPrimary`|Is Primary|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`OriginalSvcAppointment`|Original Service Appointment|string| |15| | |
|`ServiceAppointmentId`|Service Appointment ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TimeZone`|Time Zone|picklist| |40| | |
|`Transaction`|Transaction|string| |256| | |
|`UserId`|User ID|reference| |18| | |

