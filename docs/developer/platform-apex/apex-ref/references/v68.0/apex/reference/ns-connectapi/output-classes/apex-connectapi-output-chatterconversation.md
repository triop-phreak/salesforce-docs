---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a5af565d10247e85818fdde48717a2dc08b673b0ab9be9847f7436ad09b8dc79
title: ConnectApi.ChatterConversation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-chatterconversation.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-chatterconversation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a9d180d6d4f18c882f87af55541add1dd10f6ffc340ee43d59362c58baac641f
products:
  - Salesforce Platform
---

# ConnectApi.ChatterConversation

Chatter conversation.

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`conversationId`|String|ID for the conversation.|29.0|
|`conversationUrl`|String|Connect REST API URL identifying the conversation.|29.0|
|`members`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.UserSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-user-summary.md#connectapiusersummary)>|List of users in the conversation.|29.0|
|`messages`|[`ConnectApi.ChatterMessagePage`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-chattermessagepage.md)|Content of the conversation.|29.0|
|`read`|Boolean|Specifies if the conversation is read (`true`) or not read (`false`).|29.0|

