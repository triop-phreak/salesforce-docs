---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 917b046900bfa15902bc7b5fc8523d803ee368eb1fe5319503a0878c30396656
title: LiveChatButtonSkill
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-livechatbuttonskill.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-livechatbuttonskill.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eae87c9800343a56950e7fd6f1db7645b18c9b119a8651d7ea7323f4edb421b7
products:
  - Salesforce Platform
---

# LiveChatButtonSkill

Represents all the skills available to a LiveChatButton except the one currently assigned. To retrieve the skill currently assigned, query LiveChatButton. This object is available in API version 25.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [LiveChatButtonSkill](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_livechatbuttonskill.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ButtonId`|Chat Button ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|LiveChatButtonSkill ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`SkillId`|Skill ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

