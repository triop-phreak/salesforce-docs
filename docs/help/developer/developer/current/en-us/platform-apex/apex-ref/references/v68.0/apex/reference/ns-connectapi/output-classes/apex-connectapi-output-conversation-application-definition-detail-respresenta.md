---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 92c385d41c900251ae5412ec29985d45e3c953317b5c100fa61b09a5b1e036b0
title: ConnectApi.ConversationApplicationDefinitionDetailRespresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-conversation-application-definition-detail-respresenta.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-conversation-application-definition-detail-respresenta.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 122a06eb1202dd7fb2f062d374e3d4f828f7d6d07b374f7c9565d6f1bf1c2195
products:
  - Salesforce Platform
---

# ConnectApi.ConversationApplicationDefinitionDetailRespresentation

Information about the conversation application definition.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`botInfo`|[`ConnectApi.​BotInfo​Representation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-bot-info.md)|Basic information of the bot associated with this conversation application.|54.0|
|`errorMessage`|String|Error message for the failed get operation.|54.0|
|`integration​​Application`|[`ConnectApi.​Conversation​Application​IntegrationType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiconversationapplicationintegrationtype)|Conversation application integration types. Values are:<ul><li>`Api`</li><li>`Slack`</li></ul>|54.0|
|`integrationName`|String|Name of the conversation application.|54.0|
|`isSuccess`|Boolean|Success indicator of the get operation.|54.0|
|`runtimeUrl`|String|Base URL of the bot runtime API.|54.0|

