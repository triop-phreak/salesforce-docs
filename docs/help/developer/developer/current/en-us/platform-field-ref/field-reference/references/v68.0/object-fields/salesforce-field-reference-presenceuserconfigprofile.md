---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d7463cf015bfa3961b3c82fdeed96bf9b7ce3b44525a833f7f5c5058487b78cd
title: PresenceUserConfigProfile
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-presenceuserconfigprofile.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-presenceuserconfigprofile.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4602eeb0a131d20725d5258a1daec915f07163363d910b59e8b76bd086a0f6fd
products:
  - Salesforce Platform
---

# PresenceUserConfigProfile

Represents a configuration that determines the settings that are assigned to presence users who are assigned to a specific profile. User-level configurations override profile-level configurations. This object is available in API version 32.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [PresenceUserConfigProfile](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_presenceuserconfigprofile.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Presence Configuration for Profile ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`PresenceUserConfigId`|Presence Configuration ID|reference| |18| | |
|`ProfileId`|Profile ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

