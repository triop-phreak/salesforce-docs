---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fffb087c484c09b5b5039909c4d9ebc185904f1c2e1a138a691d912af6920831
title: ConnectApi.ZoneSearchResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-zonesearchresult.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-zonesearchresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0f2ed74e46ff27404ceb57ebd326437edbc127360cc1b0f5b8ab313d8d6d71b3
products:
  - Salesforce Platform
---

# ConnectApi.ZoneSearchResult

Information about a specific zone search result.

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`hasBestAnswer`|Boolean|Indicates if the search result has a best answer.|29.0|
|`id`|String|ID of the search result. The search result can be a question or an article.|29.0|
|`title`|String|Title of the search result.|29.0|
|`type`|`ConnectApi.​ZoneSearch​ResultType` Enum|Specifies the zone search result type.<ul><li>`Article`—Search results contain only articles.</li><li>`Question`—Search results contain only questions.</li></ul>|29.0|
|`voteCount`|String|Number of votes given to the search result.|29.0|

**See Also**  


-   [ConnectApi.ZoneSearchPage](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-zonesearchpage.md)

