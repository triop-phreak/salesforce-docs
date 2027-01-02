---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dd7789d896ce0ce56de5714355008287fcae539617b6460fd31e9a28a6765f5f
title: UserConfigTransferSkill
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-userconfigtransferskill.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-userconfigtransferskill.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: df2de298ae0ebacdfe476eee6110af47b61e499c433254c1fce655c2a3f8d06c
products:
  - Salesforce Platform
---

# UserConfigTransferSkill

Represents the association between a Chat configuration and a skill. This association allows users associated with a specific configuration to transfer chats to agents who have that skill.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [UserConfigTransferSkill](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_userconfigtransferskill.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|UserConfigTransferSkill ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LiveChatUserConfigId`|Chat Agent Configuration ID|reference| |18| | |
|`SkillId`|Skill ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

