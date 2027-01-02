---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cbe49e20109fc4a03b7f0e24440626f0e478207624c34fb2b87ab3c39ba74f1d
title: ConnectApi.ManagedContentDeliveryChannelsRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-managed-content-delivery-channels.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-delivery-channels.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 23108cdc1bad38f4a574a12acd6fc85baa9782fe60d584c10182343364c55dbe
products:
  - Salesforce Platform
---

# ConnectApi.ManagedContentDeliveryChannelsRepresentation

Collection of managed content delivery channels.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`channels`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​ManagedContent​DeliveryChannel​SummaryRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-delivery-channel-summary.md)>|List of managed content delivery channels.|62.0|
|`currentPageUrl`|String|Connect REST API URL identifying the current page.|62.0|
|`nextPageUrl`|String|Connect REST API URL identifying the next page, or `null` if there isn’t a next page.|62.0|
|`previousPageUrl`|String|Connect REST API URL identifying the previous page, or `null` if there isn’t a previous page.|62.0|
|`totalChannels`|Integer|Total number of managed content delivery channels.|62.0|

**See Also**  


-   [getAllDeliveryChannels(pageParam, pageSize)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-managedcontent-static-methods.md#getalldeliverychannelspageparam-pagesize)

