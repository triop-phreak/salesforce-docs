---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 502b0d302e06967a9c88930667cc696364b909fd1097560bb26409b13b02d7d6
title: ConnectApi.ChatterMessagePage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-chattermessagepage.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-chattermessagepage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2db9c872bbb1cc67739668056fcb1f7d44d0e969b628f1c9f6f40ca8b59678de
products:
  - Salesforce Platform
---

# ConnectApi.ChatterMessagePage

Chatter message page.

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`currentPageToken`|String|Token identifying the current page.|29.0|
|`currentPageUrl`|String|Connect REST API URL identifying the current page.|29.0|
|`messages`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.ChatterMessage`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-chattermessage.md#connectapichattermessage)>|Messages on the current page.|29.0|
|`nextPageToken`|String|Token identifying the next page, or `null` if there isn’t a next page.|29.0|
|`nextPageUrl`|String|Connect REST API URL identifying the next page, or `null` if there isn’t a next page.|29.0|

**See Also**  


-   [ConnectApi.ChatterConversation](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-chatterconversation.md)

