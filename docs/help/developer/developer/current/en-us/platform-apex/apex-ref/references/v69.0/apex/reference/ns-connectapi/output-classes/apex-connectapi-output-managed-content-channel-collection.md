---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 20740159c5a1257fec383eeb918f6f26bcc9b6c5c5dc8136eef616f4fa7f38d7
title: ConnectApi.ManagedContentChannelCollection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-managed-content-channel-collection.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-channel-collection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e1df8619437317eb898813fc489a463b3081efa03f3e3dfdbd306faa63b6db0d
products:
  - Salesforce Platform
---

# ConnectApi.ManagedContentChannelCollection

Collection of managed content channels.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`channels`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​ManagedContent​Channel`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-channel.md)>|List of managed content channels.|48.0–61.0|
|`currentPageUrl`|String|Connect REST API URL identifying the current page.|48.0–61.0|
|`nextPageUrl`|String|Connect REST API URL identifying the next page, or `null` if there isn’t a next page.|48.0–61.0|
|`previousPageUrl`|String|Connect REST API URL identifying the previous page, or `null` if there isn’t a previous page.|48.0–61.0|
|`totalChannels`|Integer|Total number of managed content channels.|48.0–61.0|

