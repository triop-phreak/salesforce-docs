---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 73c1bdb626b4dfe1f6fcc9de52c5b1d4e848f103283f61c105a8c5318fac0a79
title: ConnectApi.​EinsteinPrompt​Template​Generations​Representation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_einstein_prompt_template_generations.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_einstein_prompt_template_generations.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: a47ba596e5ef8d493e7a0f65892203299484bca7be59021c504a0bbc9039df20
description: Generated response from the LLM provider and resolved prompt template text.
---
# ConnectApi.​EinsteinPrompt​Template​Generations​Representation

Generated response from the LLM provider and resolved prompt template text.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| citations | [ConnectApi.EinsteinLlmGenerationCitationOutput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_einstein_llm_generation_citation.htm "Source information associated with a generated response.") | Source information associated with the generated responses. | 62.0 |
| fileData | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.EinsteinPromptTemplateAttachment](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_einstein_prompt_template_attachment.htm#apex_connectapi_output_einstein_prompt_template_attachment "Data for file attachments to prompts.")\> | File data of the input files used in generation. | 63.0 |
| generationErrors | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.EinsteinPromptTemplateGenerationsError](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_einstein_prompt_template_generations_error.htm#apex_connectapi_output_einstein_prompt_template_generations_error "Error response to a prompt template generation request.")\> | List of errors associated with the generated responses, if any. | 60.0 |
| generations | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.EinsteinLlmGenerationItemOutput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_einstein_llm_generation_item.htm#apex_connectapi_output_einstein_llm_generation_item "Generated response from the LLM provider.")\> | List of generated responses from the LLM provider. | 60.0 |
| isSummarized | Boolean | Specifies whether the generated response contains summarized text (true) or not (false). | 61.0 |
| parameters | [ConnectApi.WrappedMapObject](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_wrapped_ma.htm "Map of a parameter name and value.") | Map of parameters and values for the LLM provider parameters. | 60.0 |
| mergeField​Information | [ConnectApi.EinsteinPromptTemplateMergeFieldInformationContext](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_einstein_prompt_template_merge_field_information_contex.htm "Representation for merge field information context") | Merge field information mapping used for annotations in the resolved prompt. | 64.0 |
| prompt | String | Prompt template text with resolved inputs. | 60.0 |
| promptTemplate​DevName | String | Developer name or ID of the prompt template record. | 60.0 |
| requestId | String | ID of the generation request sent to the LLM provider. | 60.0 |
| renderConfiguration | String | Render configuration used for rendering output in embeddable prompt display component. | 65.0 |
| requestMessages | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​EinsteinPrompt​TemplateMask​Content​](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_einstein_prompt_template_mask_content.htm#apex_connectapi_output_einstein_prompt_template_mask_content "Generated response with masked data and masking information for a prompt template.")\> | List of resolved prompt templates with masked data and masking information. | 61.0 |
| responseMessages | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​EinsteinPrompt​TemplateMask​Content​](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_einstein_prompt_template_mask_content.htm#apex_connectapi_output_einstein_prompt_template_mask_content "Generated response with masked data and masking information for a prompt template.")\> | List of generated responses with masked data and masking information for the specified prompt template. | 61.0 |
| slotsMasking​Information | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​EinsteinPrompt​TemplateMaskData](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_einstein_prompt_template_mask_data.htm#apex_connectapi_output_einstein_prompt_template_mask_data "Information about masked data for a prompt template.")\> | List of original and placeholder values of the masked data. | 61.0 |