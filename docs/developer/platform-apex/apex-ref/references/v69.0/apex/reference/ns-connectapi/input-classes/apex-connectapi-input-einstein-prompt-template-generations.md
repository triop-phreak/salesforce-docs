---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 33773b50171183fbc752a6983a9a83e89b34d6f3b3a6e0a6858d095ed2e5fd6e
title: ConnectApi.​EinsteinPrompt​Template​GenerationsInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-einstein-prompt-template-generations.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-einstein-prompt-template-generations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2719f129b615e59644e087745838f522e0df53a1a78785b93104d73a783c10b0
products:
  - Salesforce Platform
---

# ConnectApi.​EinsteinPrompt​Template​GenerationsInput

Prompt template input parameters to use for generation.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`additional​Config`|[`ConnectApi.​EinsteinLlm​Additional​ConfigInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-einstein-llm-additional-config.md)|Configuration information for the LLM provider.|Required|60.0|
|`citationMode`|String|Mode of citations for the specified prompt template. Valid values are:<ul><li>`post_generation`—Citations are generated after the generated response for the specified prompt template.</li><li>`off`—Citations aren't generated for the specified prompt template.</li></ul>|Optional|62.0|
|`inputParams`|[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String, [`ConnectApi.WrappedValue`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-wrapped-valu.md)>|Parameters and values to resolve the specified prompt template.|Required|60.0|
|`isPreview`|Boolean|Specifies whether to only resolve the prompt template (`true`) or to resolve the prompt template and generate an LLM response (`false`).|Required|60.0|
|`outputLanguage`|String|Language code for the language to generate the LLM response in. See [Supported Languages in Prompt Template Responses](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_localize_responses.htm&type=5).|Optional|61.0|
|`tags`|[ConnectApi.WrappedValue](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-wrapped-valu.md)|Map of wrapped values, such as free-form user feedback, that can be used to resolve a specified prompt template.|Optional|62.0|

