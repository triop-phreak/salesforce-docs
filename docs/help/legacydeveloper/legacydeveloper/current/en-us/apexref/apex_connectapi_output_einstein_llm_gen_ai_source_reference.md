---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 0461776a6676e5e39b4e47a8e43930b52b3974b2050920b26a3e095af94664a5
title: ConnectApi.EinsteinLlmGenAiSourceReference
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_einstein_llm_gen_ai_source_reference.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_einstein_llm_gen_ai_source_reference.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1bfcbddec70bea7ffbcb96c7f18eefea4bf9e7909082d722b5666216982913d7
description: Source from a data provider.
---
# ConnectApi.EinsteinLlmGenAiSourceReference

Source from a data provider.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| contents | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​EinsteinLlmGeneration​GenAiSource​ContentInfo](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_einstein_llm_generation_gen_ai_source_content_info.htm "Values from a source that is cited in a generated response.")\> | List of values from the source that are used for grounding a generated response. | 62.0 |
| metadata | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​EinsteinLlmGeneration​GenAiSource​ReferenceInfo](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_einstein_llm_generation_gen_ai_source_reference_info.htm "Metadata from a source from a data provider.")\> | List of metadata for the source, such as URLs or record IDs. | 62.0 |