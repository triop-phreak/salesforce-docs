---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b45def6fd1bb9d24baa0597faadd5dbb463c95fdcb04ec964acc8d931e80027a
title: OmniSupervisorConfigUser
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-omnisupervisorconfiguser.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-omnisupervisorconfiguser.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d89f071c80c7b1ffeb05bda635101ee09113f68c553089f6a6b977683ce49b80
products:
  - Salesforce Platform
---

# OmniSupervisorConfigUser

Represents the users to whom a Command Center for Service configuration applies. User-level configurations override profile-level configurations. This object is available in API version 41.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [OmniSupervisorConfigUser](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_omnisupervisorconfiguser.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Omni Supervisor Configuration for User ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`OmniSupervisorConfigId`|Omni Supervisor Configuration ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UserId`|User ID|reference| |18| | |

