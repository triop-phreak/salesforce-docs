---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cd04ed97b5d48e1568670f0c9e3e3801e70549cc2a4955200dd89cce710bc6b0
title: ConnectApi.ChatterConversationPage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-chatterconversationpage.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-chatterconversationpage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 05982b21c714ba1bfba076f59d30de0364f8caf20ddc641c7a8d8e59a031bd75
products:
  - Salesforce Platform
---

# ConnectApi.ChatterConversationPage

Chatter conversation page.

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`conversations`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.ChatterConversationSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-chatterconversationsummary.md#connectapichatterconversationsummary)>|List of conversations on the page.|29.0|
|`currentPageToken`|String|Token identifying the current page.|29.0|
|`currentPageUrl`|String|Connect REST API URL identifying the current page.|29.0|
|`nextPageToken`|String|Token identifying the next page, or `null` if there isn’t a next page.|29.0|
|`nextPageUrl`|String|Connect REST API URL identifying the next page, or `null` if there isn’t a next page.|29.0|

