---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3f62ad874c0d9beb0de919b445ae87ce69a32d52de5e9dfc386b695ac8f8d912
title: ConnectApi.OrderSummaryCollectionRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-order-summary-collection.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-order-summary-collection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c508183c0074c0aac72299e077bba09e213ac18be7f15025a672768803904b1a
products:
  - Salesforce Platform
---

# ConnectApi.OrderSummaryCollectionRepresentation

Collection of order summaries.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`count`|Integer|Total count of order summaries returned on the current page.|51.0|
|`currentPageToken`|String|Token identifying the current page.|51.0|
|`currentPageUrl`|String|Connect REST API URL identifying the current page.|51.0|
|`nextPageToken`|String|Token identifying the next page, or `null` if there isn’t a next page.|51.0|
|`nextPageUrl`|String|Connect REST API URL identifying the next page, or `null` if there isn’t a next page.|51.0|
|`orderSummaries`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​OrderSummary​Representation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-order-summary.md)>|Collection of order summaries.|51.0|
|`previousPageToken`|String|Token identifying the previous page, or `null` if there isn’t a previous page.|51.0|
|`previousPageUrl`|String|Connect REST API URL identifying the previous page, or `null` if there isn’t a previous page.|51.0|
|`sortOrder`|[`ConnectApi.​OrderSummary​SortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiordersummarysortorder)|Sort order for order summaries. Values are:<ul><li>`CreatedDateAsc`—Sorts by the oldest created date.</li><li>`CreatedDateDesc`—Sorts by the most recent created date.</li><li>`OrderedDateAsc`—Sorts by the oldest ordered date.</li><li>`OrderedDateDesc`—Sorts by the most recent ordered date.</li></ul>|51.0|

