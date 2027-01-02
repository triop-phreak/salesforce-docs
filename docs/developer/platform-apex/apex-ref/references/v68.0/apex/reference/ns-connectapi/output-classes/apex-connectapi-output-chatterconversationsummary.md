---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 55d1b125c42eed086e12df9f81994168ccffbe2b9d3ac06e21cfff4cce24f406
title: ConnectApi.ChatterConversationSummary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-chatterconversationsummary.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-chatterconversationsummary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 81a1872105d082d23d674083a84c810adc5f4fbf0b4399171625240ed94130f7
products:
  - Salesforce Platform
---

# ConnectApi.ChatterConversationSummary

Chatter conversation summary.

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`id`|String|ID for the conversation summary.|29.0|
|`latestMessage`|[`ConnectApi.ChatterMessage`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-chattermessage.md)|Contents of the latest message.|29.0|
|`members`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.UserSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-user-summary.md#connectapiusersummary)>|List of members in the conversation.|29.0|
|`read`|Boolean|Specifies if the conversation is read (`true`) or not read (`false`).|29.0|
|`url`|String|Connect REST API URL to the conversation summary.|29.0|

**See Also**  


-   [ConnectApi.ChatterConversationPage](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-chatterconversationpage.md)

