---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 740ac3c56421459dbe2cad99d54a1d8963043dae0cc4906dcc4fb8f4e75a9cc8
title: ConnectApi.EinsteinLlmGenAiSourceReference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-einstein-llm-gen-ai-source-reference.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-einstein-llm-gen-ai-source-reference.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 61b2313f0220f9358b23ba19fd11c2e97e9d23bdab23bdceb37b9b8131a667b4
products:
  - Salesforce Platform
---

# ConnectApi.EinsteinLlmGenAiSourceReference

Source from a data provider.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`contents`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​EinsteinLlmGeneration​GenAiSource​ContentInfo`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-einstein-llm-generation-gen-ai-source-content-info.md)>|List of values from the source that are used for grounding a generated response.|62.0|
|`metadata`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​EinsteinLlmGeneration​GenAiSource​ReferenceInfo`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-einstein-llm-generation-gen-ai-source-reference-info.md)>|List of metadata for the source, such as URLs or record IDs.|62.0|

