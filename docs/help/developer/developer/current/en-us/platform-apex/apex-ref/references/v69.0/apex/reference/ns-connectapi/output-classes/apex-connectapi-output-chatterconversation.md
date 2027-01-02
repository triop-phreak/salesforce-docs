---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 08b89cba7ad981a610036483246cbcf5d30686260fb3aeadfea2be29cae16d27
title: ConnectApi.ChatterConversation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-chatterconversation.md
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

