---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e396e918097905eda4bc0228377f486ec72585d42e85ce1796ea0851de1d9836
title: LiveChatUserConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-livechatuserconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-livechatuserconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9033f26bf7a1438d3aef502cd42d133a6c0cb6e13db259d605da866b121efda6
products:
  - Salesforce Platform
---

# LiveChatUserConfig

Represents a setting that controls the console settings for Chat users. This object is available in API version 24.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [LiveChatUserConfig](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_livechatuserconfig.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AutoGreeting`|Auto Greeting|textarea| |1000| | |
|`Capacity`|Chat Capacity|int|9| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CriticalWaitTime`|Critical Wait Alert Time (seconds)|int|9| | | |
|`CustomAgentName`|Custom Agent Name|string| |255| | |
|`DeveloperName`|Developer Name|string| |80| | |
|`HasLogoutSound`|Play a notification sound if Omni Channel loses connection|boolean| | | | |
|`HasNotifications`|Notifications Enabled|boolean| | | | |
|`HasRequestSound`|Play a notification sound for chat requests|boolean| | | | |
|`HasSneakPeek`|Sneak Peek Enabled|boolean| | | | |
|`HasTransferConferenceGreeting`|Disable Auto Greeting on Transfer/Conference|boolean| | | | |
|`Id`|Chat Agent Configuration ID|id| |18| | |
|`IsAutoAwayOnDecline`|Auto Away on Decline|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Chat Agent Configuration Name|string| |80| | |
|`OptionsHasAgentFileTransfer`|Agent File Transfer Enabled|boolean| | | | |
|`OptionsHasAgentSneakPeek`|Agent Sneak Peek Enabled|boolean| | | | |
|`OptionsHasAssistanceFlag`|Assistance Flag Enabled|boolean| | | | |
|`OptionsHasChatConferencing`|Chat Conferencing Enabled|boolean| | | | |
|`OptionsHasChatMonitoring`|Chat Monitoring Enabled|boolean| | | | |
|`OptionsHasChatTransferToAgent`|Chat Transfer To Agents Enabled|boolean| | | | |
|`OptionsHasChatTransferToButton`|Chat Transfer To Chat Buttons Enabled|boolean| | | | |
|`OptionsHasChatTransferToSkill`|Chat Transfer To Skills Enabled|boolean| | | | |
|`OptionsHasTransferConferenceGreeting`|HasTransferConferenceGreeting|boolean| | | | |
|`OptionsHasVisitorBlocking`|Visitor Blocking Enabled|boolean| | | | |
|`OptionsHasWhisperMessage`|Whisper Messages Enabled|boolean| | | | |
|`OptionsIsAutoAwayOnPushTimeout`|Auto Away on Push Time-Out|boolean| | | | |
|`SupervisorDefaultAgentStatus`|Default Agent Status Filter|picklist| |255| | |
|`SupervisorDefaultButtonId`|Chat Button ID|reference| |18| | |
|`SupervisorDefaultSkillId`|Skill ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

