---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 550f34eeba26680da3f16f79023c40b1e071a87484746343a868ebe5234268fa
title: ConnectApi.​EinsteinPrompt​TemplateMask​Content​Representation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_einstein_prompt_template_mask_content.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_einstein_prompt_template_mask_content.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 838047ea099628fd1e9f727e61b60198bfea485566ca95ce7bf2424807275b8d
description: Generated response with masked data and masking information for a prompt template.
---
# ConnectApi.​EinsteinPrompt​TemplateMask​Content​Representation

Generated response with masked data and masking information for a prompt template.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| content | String | Text of generated response or resolved prompt template with masked data. | 61.0 |
| moderation​Settings | [ConnectApi.​EinsteinPrompt​TemplateMaskSettings​Representation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_einstein_prompt_template_mask_settings.htm "Data masking settings for a prompt template.") | Data masking settings for the specified prompt template. | 61.0 |
| role | String | Role in the Salesforce role hierarchy of the user executing the prompt template. | 61.0 |