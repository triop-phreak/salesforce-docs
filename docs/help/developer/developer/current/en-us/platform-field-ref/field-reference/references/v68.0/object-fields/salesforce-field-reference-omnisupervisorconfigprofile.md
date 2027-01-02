---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2ed928f8b3974ae2f8a49238d09dca8fb461c9a41abf234ac98d6e4764521741
title: OmniSupervisorConfigProfile
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-omnisupervisorconfigprofile.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-omnisupervisorconfigprofile.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0dfd74bcfc11f9a796ce1e90d1aacedd0ce3cd96f9bf37380118c99a7fe8c5d5
products:
  - Salesforce Platform
---

# OmniSupervisorConfigProfile

Represents the supervisor profiles to which a Command Center for Service configuration applies. User-level configurations override profile-level configurations. This object is available in API version 41.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [OmniSupervisorConfigProfile](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_omnisupervisorconfigprofile.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Omni Supervisor Configuration for Profile ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`OmniSupervisorConfigId`|Omni Supervisor Configuration ID|reference| |18| | |
|`ProfileId`|Profile ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

