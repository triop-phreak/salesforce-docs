---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8468307f3fffa6d9ee2277ba51f5c99a4ba484a40d9e9abf8be9e4e93ff8270b
title: ApplicationFormParticipant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-applicationformparticipant.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-applicationformparticipant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c860bafaf5523e9066280dbb285debcf27d5ae37eb309dd09b96b489dd860119
products:
  - Salesforce Platform
---

# ApplicationFormParticipant

Represents information about a user or group of participants who have access to an application form. This object is available in API version 62.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ApplicationFormParticipant in the *Developer Guide* and *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApplicationFormId`|Application Form ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Application Form Participant ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`ParticipantId`|Participant ID|reference| |18| | |
|`ParticipantRoleId`|Participant Role ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## ApplicationFormParticipantHistory

History for tracked fields of ApplicationFormParticipant.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApplicationFormParticipantId`|Application Form Participant ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Application Form Participant History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

