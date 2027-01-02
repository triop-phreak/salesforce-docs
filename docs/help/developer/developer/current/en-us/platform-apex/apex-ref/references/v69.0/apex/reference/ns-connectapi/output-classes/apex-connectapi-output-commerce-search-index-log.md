---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 63f66595a28f7c46fb4b6ce3c88d7d95ee0fe9c695c77cffb39fc6f7b34f34e1
title: ConnectApi.CommerceSearchIndexLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-commerce-search-index-log.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-commerce-search-index-log.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6382cf269cbd878023584085ef51880e4de4d9842dc27dc86087473dd5dee9d3
products:
  - Salesforce Platform
---

# ConnectApi.CommerceSearchIndexLog

Search index log information.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`catalog​SnapshotTime`|Datetime|Catalog snapshot time of the index build.|57.0|
|`completionDate`|Datetime|Completion date of the index build.|57.0|
|`createdById`|String|ID of the user who initiated the index build.|57.0|
|`index​BuildStatus`|[`ConnectApi.​CommerceSearch​IndexStatus`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicommercesearchindexstatus)|Status of the index. Values are:<ul><li>`Completed`</li><li>`Failed`</li><li>`InProgress`</li></ul>|57.0|
|`indexBuildType`|[`ConnectApi.​CommerceSearch​IndexBuildType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicommercesearchindexbuildtype)|Build type of the index. Values are:<ul><li>`Full`</li><li>`Incremental`</li></ul>|57.0|
|`indexId`|String|ID of the index build.|57.0|
|`message`|String|Detailed message for the index build status.|57.0|
|`number​OfProducts`|Integer|Number of new or changed products in the index build.|57.0|

