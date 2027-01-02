---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 07826ce671afd7a445ada97c4cb31cb27feef82840a0d6e5d44b8ba19a5b542a
title: CollaborationGroupMember
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-collaborationgroupmember.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-collaborationgroupmember.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fb3bf5299a3f94f9d81e8ebd809533fa6aaebea3573c3cc5d043c8e60dd98b8c
products:
  - Salesforce Platform
---

# CollaborationGroupMember

Represents a member of a Chatter group. This object is available in API version 19.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [CollaborationGroupMember](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_collaborationgroupmember.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CollaborationGroupId`|CollaborationGroup ID|reference| |18| | |
|`CollaborationRole`|Group Member Role|picklist| |40| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Group Member Id|id| |18| | |
|`LastFeedAccessDate`|Last Feed Access Date|datetime| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MemberId`|Member ID|reference| |18| | |
|`NetworkId`|Network ID|reference| |18| | |
|`NotificationFrequency`|Notification Frequency|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

