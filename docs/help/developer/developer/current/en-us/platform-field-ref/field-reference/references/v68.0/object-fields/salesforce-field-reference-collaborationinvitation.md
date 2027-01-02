---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8fbc1b7caf86dc39ce7c0034455bcf408ca58b1c01a98b2ecb1bda46681f9509
title: CollaborationInvitation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-collaborationinvitation.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-collaborationinvitation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 80de4c4ba9e44482535062154ef6a9a1e0dd86a0b71c15f053203adc7cf88155
products:
  - Salesforce Platform
---

# CollaborationInvitation

Represents an invitation to join Chatter, either directly or through a group. This object is available in API version 21.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [CollaborationInvitation](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_collaborationinvitation.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Chatter Invitation Id|id| |18| | |
|`InvitedUserEmail`|Invited Email|string| |240| | |
|`InvitedUserEmailNormalized`|Invited Email (Normalized)|email| |80| | |
|`InviterId`|Inviter User ID|reference| |18| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Modified Date|datetime| | | | |
|`OptionalMessage`|Optional Message|string| |255| | |
|`ParentId`|Parent ID|reference| |18| | |
|`SharedEntityId`|Shared Entity ID|reference| |18| | |
|`Status`|Invitation Status|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

