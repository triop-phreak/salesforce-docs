---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 70fbfffc628ad1ed4ee6188869ed0394e91a92f3a8ca106cf788aa638eec2fa5
title: ConnectApi.EinsteinLlmGenerationCitationOutput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-einstein-llm-generation-citation.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-einstein-llm-generation-citation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 60372508472d71afaf9e66d92bb1e1889e3011bfe6dd08dd7b18ceb9bda45ae6
products:
  - Salesforce Platform
---

# ConnectApi.EinsteinLlmGenerationCitationOutput

Source information associated with a generated response.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`citedReferences`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​EinsteinLlmGeneration​GenAiCitedReference`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-einstein-llm-generation-gen-ai-cited-reference.md)>|List of metadata for the sources that are cited in the generated response.|62.0|
|`sourceReferences`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​EinsteinLlmGenAi​SourceReference`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-einstein-llm-generation-gen-ai-source-reference-info.md)>|List of sources from one or more data providers.|62.0|

