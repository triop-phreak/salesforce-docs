---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f658fd2a6bed7008c952a7634f3d81d864b0d816b6b25b8a5f197898c2135df5
title: ConnectApi.CdpCalculatedInsightPageData
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-cdp-calculated-insight-collection-data.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cdp-calculated-insight-collection-data.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a1063237f1ec17bc75c8cd89b941698932e7d321aa2f051a2b58a28f79e2ba13
products:
  - Salesforce Platform
---

# ConnectApi.CdpCalculatedInsightPageData

Calculated insight collection data.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`count`|Integer|Number of results returned in the page.|57.0|
|`currentPageToken`|String|Token identifying the current page.|57.0|
|`currentPageUrl`|String|Connect REST API URL identifying the current page.|57.0|
|`items`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​CdpCalculated​InsightOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cdp-calculated-insight.md)>|List of calculated insights.|57.0|
|`nextPageToken`|String|Token identifying the next page, or `null` if there isn’t a next page.|57.0|
|`nextPageUrl`|String|Connect REST API URL identifying the next page, or `null` if there isn’t a next page.|57.0|
|`previousPageToken`|String|Token identifying the previous page, or `null` if there isn’t a previous page.|57.0|
|`previousPageUrl`|String|Connect REST API URL identifying the previous page, or `null` if there isn’t a previous page.|57.0|
|`total`|Integer|Total row count of calculated insights.|57.0|

**See Also**  


-   [ConnectApi.CdpCalculatedInsightPage](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-cdp-calculated-insight-collection.md)

