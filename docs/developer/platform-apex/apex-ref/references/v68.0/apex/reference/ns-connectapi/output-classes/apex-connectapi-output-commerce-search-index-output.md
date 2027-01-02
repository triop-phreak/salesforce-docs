---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e85ad701a5fd20d44e50435e043172d8ec9d3357b89e25e7f2e41bf423139347
title: ConnectApi.CommerceSearchIndex
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-commerce-search-index-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-commerce-search-index-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 462de4ddf65295997570ecd546e989c0a71a2c73fc58c52ba6fdd09c43b827f8
products:
  - Salesforce Platform
---

# ConnectApi.CommerceSearchIndex

Index information.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`completionDate`|Datetime|Completion date and time of the index.|52.0|
|`createdDate`|Datetime|Creation date of the index.|52.0|
|`creationType`|[`ConnectApi.​CommerceSearch​IndexCreationType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicommercesearchindexcreationtype)|Creation type of the index. Values are:<ul><li>`Manual`</li><li>`Scheduled`</li></ul>|52.0|
|`id`|String|ID of the index.|52.0|
|`indexBuildType`|[`ConnectApi.​CommerceSearch​IndexBuildType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicommercesearchindexbuildtype)|Build type of the index. Values are:<ul><li>`Full`</li><li>`Incremental`</li></ul>|57.0|
|`indexStatus`|[`ConnectApi.​CommerceSearch​IndexStatus`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicommercesearchindexstatus)|Status of the index. Values are:<ul><li>`Completed`</li><li>`Failed`</li><li>`InProgress`</li></ul>|52.0|
|`indexUsage`|[`ConnectApi.​CommerceSearch​IndexUsage`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicommercesearchindexusage)|Usage of the index. Values are:<ul><li>`Live`</li><li>`OutOfUse`</li></ul>|52.0|
|`isIncrementable`|Boolean|Specifies whether the index allows incremental indexing (`true`) or not (`false`).|57.0|
|`lastCatalogSnapshotTime`|Datetime|Catalog snapshot time of the index.|57.0|
|`message`|String|Detailed message for the index status.|52.0|

**See Also**  


-   [ConnectApi.CommerceSearchIndexCollection](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-commerce-search-index-collection-output.md)

