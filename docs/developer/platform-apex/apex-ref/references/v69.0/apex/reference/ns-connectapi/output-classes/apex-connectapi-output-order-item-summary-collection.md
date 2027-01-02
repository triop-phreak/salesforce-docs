---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 732992f543711754db84651f115274b81b4654c9530999a057e5af5869e61621
title: ConnectApi.OrderItemSummaryCollection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-order-item-summary-collection.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-order-item-summary-collection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 48db5d029dd088d24acb162efc7b84996b697ec769bdd147ee902487ddd28e39
products:
  - Salesforce Platform
---

# ConnectApi.OrderItemSummaryCollection

Collection of order item summaries.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`currentPageToken`|String|Token identifying the current page of items.|51.0|
|`currentPageUrl`|String|URL to the current page of items.|51.0|
|`items`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​OrderItemSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-order-item-summary.md)>|Collection of order item summaries.|51.0|
|`nextPageToken`|String|Token identifying the next page of items.|51.0|
|`nextPageUrl`|String|URL to the next page of items.|51.0|
|`previousPageToken`|String|Token identifying the previous page of items.|51.0|
|`previousPageUrl`|String|URL to the previous page of items.|51.0|

