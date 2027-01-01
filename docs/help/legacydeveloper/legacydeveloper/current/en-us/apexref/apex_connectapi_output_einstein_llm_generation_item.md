---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: b922285df74623de8799c35782acabe8ffc06c222ce8eb31968e54ec4651e41b
title: ConnectApi.​EinsteinLLM​GenerationItem​Output
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_einstein_llm_generation_item.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_einstein_llm_generation_item.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3adff4add033c0a77811a0e42ba00a97e93172fedf4179d857388ee215d477ca
description: Generated response from the LLM provider.
---
# ConnectApi.​EinsteinLLM​GenerationItem​Output

Generated response from the LLM provider.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| contentQuality​Representation | [ConnectApi.​EinsteinLlm​Generations​Content​Quality](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_einstein_llm_generations_content_quality.htm "Quality information about the generated response.") | Specifies whether the generated response contains toxic language (true) or not (false). | 61.0 |
| parameters | String | Parameter values for the LLM provider. | 60.0 |
| responseId | String | ID of the generated response. | 60.0 |
| safetyScore​Representation | [ConnectApi.​EinsteinLlm​Generation​SafetyScore​Output](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_einstein_llm_generations_safety_score.htm "Safety score information related to the LLM response.") | Safety score information related to the generated response. | 60.0 |
| structuredResponse | String | Structured response representation of the generated response. | 64.0 |
| text | String | Text of generated response. | 60.0 |