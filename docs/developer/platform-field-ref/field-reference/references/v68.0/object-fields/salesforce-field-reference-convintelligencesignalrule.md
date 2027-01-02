---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5beacfb17760b3706e15a79209cdb5ab310690e3e5d202ed4fb09166603a8fe2
title: ConvIntelligenceSignalRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-convintelligencesignalrule.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-convintelligencesignalrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 13916ffd5827f86ddd1b72dc1c2d8151d26d6505644949cfe71308610cf2eb20
products:
  - Salesforce Platform
---

# ConvIntelligenceSignalRule

Represents a conversation intelligence signal rule. The rule triggers actions based on real-time intelligence signals from your telephony system or keywords mentioned by support reps or customers. The rule contains a set of conditions (subrules) and the filter logic used to evaluate those conditions to determine whether to trigger actions. This object is available in API version 62.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ConvIntelligenceSignalRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_convintelligencesignalrule.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActionType`|Action Type|picklist| |255| | |
|`ActionValue`|Action Value|string| |255| | |
|`ConversationChannelId`|Conversation Channel ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Criteria`|Criteria|string| |255| | |
|`DeveloperName`|Developer Name|string| |80| | |
|`Id`|Conversation Intelligence Signal Rule ID|id| |18| | |
|`IsActive`|Is Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Label`|Label|string| |255| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ParticipantRole`|Participant Role|picklist| |255| | |
|`Service`|Service|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

