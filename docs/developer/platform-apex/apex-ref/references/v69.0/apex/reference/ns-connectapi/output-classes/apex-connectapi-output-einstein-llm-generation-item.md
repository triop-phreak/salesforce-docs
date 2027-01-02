---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 089247afd580f8ed560493b484d1203ffca23e7aba3268a6eaf962c35580262e
title: ConnectApi.​EinsteinLLM​GenerationItem​Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-einstein-llm-generation-item.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-einstein-llm-generation-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cff4485cf295dd6c6dcdb05d5af176c8403c6a8253d509a2f1cb36cf7a1c7fee
products:
  - Salesforce Platform
---

# ConnectApi.​EinsteinLLM​GenerationItem​Output

Generated response from the LLM provider.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`contentQuality​Representation`|[`ConnectApi.​EinsteinLlm​Generations​Content​Quality`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-einstein-llm-generations-content-quality.md)|Specifies whether the generated response contains toxic language `(true)` or not `(false)`.|61.0|
|`parameters`|String|Parameter values for the LLM provider.|60.0|
|`responseId`|String|ID of the generated response.|60.0|
|`safetyScore​Representation`|[`ConnectApi.​EinsteinLlm​Generation​SafetyScore​Output`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-einstein-llm-generations-safety-score.md)|Safety score information related to the generated response.|60.0|
|`structuredResponse`|String|Structured response representation of the generated response.|64.0|
|`text`|String|Text of generated response.|60.0|

