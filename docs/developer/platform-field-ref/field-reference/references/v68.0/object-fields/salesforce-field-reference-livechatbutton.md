---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e85f396c1aae29e464174181b7e8ada6e6130ffe0e7e2ccb546ed9474d2c814f
title: LiveChatButton
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-livechatbutton.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-livechatbutton.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2286180dac5312c7749e8bca83260e0df504fcbe2dd277cf8bd74b14e251a967
products:
  - Salesforce Platform
---

# LiveChatButton

Represents a button that allows visitors to request chats with Chat users. This object is available in API version 24.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [LiveChatButton](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_livechatbutton.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Animation`|Animation|picklist| |255| | |
|`AutoGreeting`|Auto Greeting|textarea| |1000| | |
|`ChasitorIdleTimeout`|Customer Time-Out (seconds)|int|9| | | |
|`ChasitorIdleTimeoutWarning`|Customer Time-Out Warning (seconds)|int|9| | | |
|`ChatPageId`|Visualforce Page ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CustomAgentName`|Custom Agent Name|string| |255| | |
|`DeveloperName`|Developer Name|string| |80| | |
|`HasQueue`|Enable queue|boolean| | | | |
|`Id`|Chat Button ID|id| |18| | |
|`InviteEndPosition`|End Position|picklist| |255| | |
|`InviteImageId`|Static Resource ID|reference| |18| | |
|`InviteStartPosition`|Start Position|picklist| |255| | |
|`IsActive`|Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsRoutingFlowEnabled`|Use a flow for routing (recommended)|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Name|string| |80| | |
|`NumberOfReroutingAttempts`|Number of Rerouting Attempts|int|9| | | |
|`OfflineImageId`|Static Resource ID|reference| |18| | |
|`OnlineImageId`|Static Resource ID|reference| |18| | |
|`OptionsHasChasitorIdleTimeout`|Enable customer timeout|boolean| | | | |
|`OptionsHasInviteAfterAccept`|Allow invitation to be triggered again after accepting|boolean| | | | |
|`OptionsHasInviteAfterReject`|Allow invitation to be triggered again after rejecting|boolean| | | | |
|`OptionsHasRerouteDeclinedRequest`|Reroute Declined Requests|boolean| | | | |
|`OptionsIsAutoAccept`|isAutoAccept|boolean| | | | |
|`OptionsIsInviteAutoRemove`|Auto Remove Invitation|boolean| | | | |
|`OverallQueueLength`|Overall Queue Size|int|9| | | |
|`PerAgentQueueLength`|Queue Size Per Agent|int|9| | | |
|`PostchatPageId`|Visualforce Page ID|reference| |18| | |
|`PostchatUrl`|Post-Chat URL|string| |255| | |
|`PrechatFormPageId`|Visualforce Page ID|reference| |18| | |
|`PrechatFormUrl`|Prechat Form URL|string| |255| | |
|`PushTimeout`|Push Time-Out (seconds)|int|9| | | |
|`QueueId`|Queue ID|reference| |18| | |
|`RoutingConfigurationId`|Routing Configuration ID|reference| |18| | |
|`RoutingType`|Routing Type|picklist| |255| | |
|`SiteId`|Site ID|reference| |18| | |
|`SkillId`|Skill ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TimeToRemoveInvite`|Display Time|int|9| | | |
|`Type`|Type|picklist| |255| | |
|`WindowLanguage`|Language|picklist| |255| | |

