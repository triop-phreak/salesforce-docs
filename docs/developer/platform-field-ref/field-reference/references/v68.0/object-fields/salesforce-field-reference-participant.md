---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 67c0fa1f8eed07daf21c0864be60c298430196b32c2371322bffd73495b5badc
title: Participant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-participant.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-participant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1e803a95af14915af39f5becb03e2f87dd0a93885bb306db31bea1fd65276e47
products:
  - Salesforce Platform
---

# Participant

Represents a participant in a ConversationParticipant. An existing or new Participant is referenced each time a new ConversationParticipant is created. This object is available in API version 57.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [Participant](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_participant.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Participant ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ParticipantAppType`|App Type|string| |255| | |
|`ParticipantRole`|Role|string| |36| | |
|`ParticipantSubject`|Subject|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

