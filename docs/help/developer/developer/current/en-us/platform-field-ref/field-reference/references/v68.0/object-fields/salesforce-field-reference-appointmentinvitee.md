---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 471fb763582b4251e57184576d6afad3b204e0d018a7ddadd5ce001a012902db
title: AppointmentInvitee
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-appointmentinvitee.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-appointmentinvitee.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0b4bd5419ac933bb9a1e028d5ad7c76cc62820e3ec8d42e3fe81d891b2d283fe
products:
  - Salesforce Platform
---

# AppointmentInvitee

Represents information about the participant and resources required for creating an appointment invitation URL. This object is available in API version 55.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see AppointmentInvitee in the *Salesforce Scheduler Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AppointmentInvitationId`|Appointment Invitation ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Appointment Invitee ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsPrimaryResource`|Primary Resource|boolean| | | | |
|`IsRequiredResource`|Required Resource|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Appointment Invitee Number|string| |255| | |
|`ParticipantServiceResourceId`|Resource ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

