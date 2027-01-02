---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dc88b73a8561bbb290818c330fdc2c20a21fe276150ffc596c1dc7c3e529e726
title: ConnectApi.SearchAnswer
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-search-answe.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-search-answe.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 16e86dffb0ac268154ef847f49117b6fa2585e848c81cd0b20ef6f0515bd0fc9
products:
  - Salesforce Platform
---

# ConnectApi.SearchAnswer

Results of searching objects using a natural language query.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`content`|String|AI generated response.|63.0|
|`llmGenerationId`|String|LLM generation ID used to track any feedback on the conversation.|63.0|
|`metadata`|[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String, [`ConnectApi.​ObjectMetadata`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-object-metadat.md)>|All search related metadata associated with the objects found in the results.|63.0|
|`searchObjects`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​SearchObject`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-search-objec.md)>|Record results for the natural language search.|63.0|

**See Also**  


-   [answer(q, objectApiName)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-search-static-methods.md#answerq-objectapiname)
-   [answer(q, objectApiName, displayFields)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-search-static-methods.md#answerq-objectapiname-displayfields)
-   [answer(q)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-search-static-methods.md#answerq)

