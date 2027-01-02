---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fd1220a9968c973a24a7fe898a47a5494d86c3b1aa9b73058f7e2b50e88587b9
title: CollaborationGroupMemberRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-collaborationgroupmemberrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-collaborationgroupmemberrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aeedc163d4ea8efeff01c5d843b962c58d1c248e3f29b736cf9786d20060e100
products:
  - Salesforce Platform
---

# CollaborationGroupMemberRequest

Represents a request to join a private Chatter group. This object is available in API version 21.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [CollaborationGroupMemberRequest](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_collaborationgroupmemberrequest.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CollaborationGroupId`|CollaborationGroup ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Group Member Request Id|id| |18| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`RequesterId`|User ID|reference| |18| | |
|`ResponseMessage`|Response Message|string| |255| | |
|`Status`|Status|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

