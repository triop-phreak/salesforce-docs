---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 60a69c30c2f5960640472cb0112b640670d8d7e1aa4f3c6998b8980a1ddaec8d
title: ConnectApi.ManagedContentChannelsRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-managed-content-channels.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-channels.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ac467274dc819de438acc664e2c849625c8d7f9672c409d8b25ec81bfdbe38ca
products:
  - Salesforce Platform
---

# ConnectApi.ManagedContentChannelsRepresentation

Collection of managed content channels.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`channels`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​AbstractManaged​ContentChannel​Representation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-abstract-managed-content-channel.md)>|List of managed content channels.|62.0|
|`currentPageUrl`|String|Connect REST API URL identifying the current page.|62.0|
|`nextPageUrl`|String|Connect REST API URL identifying the next page, or `null` if there isn’t a next page.|62.0|
|`previousPageUrl`|String|Connect REST API URL identifying the previous page, or `null` if there isn’t a previous page.|62.0|
|`totalChannels`|Integer|Total number of managed content channels.|62.0|

**See Also**  


-   [getManagedContentChannels(pageParam, pageSize, showDetails)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-managedcontentchannels-static-methods.md#getmanagedcontentchannelspageparam-pagesize-showdetails)

