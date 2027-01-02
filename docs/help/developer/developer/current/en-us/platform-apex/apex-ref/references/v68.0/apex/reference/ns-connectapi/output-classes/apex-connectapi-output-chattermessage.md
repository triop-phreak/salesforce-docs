---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: caf78c72119e4256acc050e7e064952f2c4bae5798f6f5936fe5e7dbf6be8813
title: ConnectApi.ChatterMessage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-chattermessage.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-chattermessage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8d85f970fca07be90f5860d5eeac5d55c15574decf95a87a71d2a55926e79073
products:
  - Salesforce Platform
---

# ConnectApi.ChatterMessage

Chatter message.

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`body`|[`ConnectApi.MessageBody`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-msg-body.md#connectapimessagebody)|Contents of the message.|29.0|
|`conversationId`|String|ID for the conversation.|29.0|
|`conversationUrl`|String|Connect REST API URL identifying the conversation.|29.0|
|`id`|String|ID of the message.|29.0|
|`recipients`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.UserSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-user-summary.md#connectapiusersummary)>|List of the recipients of the message.|29.0|
|`sender`|[`ConnectApi.UserSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-user-summary.md#connectapiusersummary)|Sender of the message.|29.0|
|`sendingCommunity`|[`ConnectApi.Reference`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-reference.md#connectapireference)|Information about the Experience Cloud site from which the message was sent.<br/>Returns `null` for the default site or if digital experiences isn’t enabled.|32.0|
|`sentDate`|Datetime|The date and time the message was sent.|29.0|
|`url`|String|Connect REST API URL identifying the current page of the conversation.|29.0|

**See Also**  


-   [ConnectApi.ChatterConversationSummary](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-chatterconversationsummary.md)
-   [ConnectApi.ChatterMessagePage](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-chattermessagepage.md)

