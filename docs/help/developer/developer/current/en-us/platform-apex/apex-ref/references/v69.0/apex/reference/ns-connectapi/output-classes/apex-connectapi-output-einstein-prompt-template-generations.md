---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ce4ea176c775ea8ea9185e69ed7c0b764bac707c45d6d77128f03b7be8b6a958
title: ConnectApi.​EinsteinPrompt​Template​Generations​Representation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-einstein-prompt-template-generations.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-einstein-prompt-template-generations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 610c386e91088fa57b10a3c00efbce7338ddd87af95b0d85ed0e4a2409f22495
products:
  - Salesforce Platform
---

# ConnectApi.​EinsteinPrompt​Template​Generations​Representation

Generated response from the LLM provider and resolved prompt template text.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`citations`|[`ConnectApi.EinsteinLlmGenerationCitationOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-einstein-llm-generation-citation.md)|Source information associated with the generated responses.|62.0|
|`fileData`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.EinsteinPromptTemplateAttachment`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-einstein-prompt-template-attachment.md#connectapieinsteinprompttemplateattachment)>|File data of the input files used in generation.|63.0|
|`generationErrors`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.EinsteinPromptTemplateGenerationsError`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-einstein-prompt-template-generations-error.md#connectapieinsteinprompttemplategenerationserror)>|List of errors associated with the generated responses, if any.|60.0|
|`generations`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.EinsteinLlmGenerationItemOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-einstein-llm-generation-item.md#connectapieinsteinllmgenerationitemoutput)>|List of generated responses from the LLM provider.|60.0|
|`isSummarized`|Boolean|Specifies whether the generated response contains summarized text `(true)` or not `(false)`.|61.0|
|`parameters`|[`ConnectApi.WrappedMapObject`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-wrapped-ma.md)|Map of parameters and values for the LLM provider parameters.|60.0|
|`mergeField​Information`|[`ConnectApi.EinsteinPromptTemplateMergeFieldInformationContext`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-einstein-prompt-template-merge-field-information-conte.md)|Merge field information mapping used for annotations in the resolved prompt.|64.0|
|`prompt`|String|Prompt template text with resolved inputs.|60.0|
|`promptTemplate​DevName`|String|Developer name or ID of the prompt template record.|60.0|
|`requestId`|String|ID of the generation request sent to the LLM provider.|60.0|
|`renderConfiguration`|String|Render configuration used for rendering output in embeddable prompt display component.|65.0|
|`requestMessages`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.​EinsteinPrompt​TemplateMask​Content​`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-einstein-prompt-template-mask-content.md#connectapieinsteinprompttemplatemaskcontentrepresentation)>|List of resolved prompt templates with masked data and masking information.|61.0|
|`responseMessages`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.​EinsteinPrompt​TemplateMask​Content​`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-einstein-prompt-template-mask-content.md#connectapieinsteinprompttemplatemaskcontentrepresentation)>|List of generated responses with masked data and masking information for the specified prompt template.|61.0|
|`slotsMasking​Information`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.​EinsteinPrompt​TemplateMaskData`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-einstein-prompt-template-mask-data.md#connectapieinsteinprompttemplatemaskdatarepresentation)>|List of original and placeholder values of the masked data.|61.0|

