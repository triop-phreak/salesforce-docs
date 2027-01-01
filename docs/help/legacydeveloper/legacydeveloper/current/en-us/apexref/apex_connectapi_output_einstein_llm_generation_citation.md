---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 9b353775a8fd73e4ef8522648fc0384f6887a8cd8d0b2d8e06f188f722b31aee
title: ConnectApi.EinsteinLlmGenerationCitationOutput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_einstein_llm_generation_citation.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_einstein_llm_generation_citation.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 79b366f5321ddb3614f893b79653cb5c148b06575223af5c5c4880a7ba430abc
description: Source information associated with a generated response.
---
# ConnectApi.EinsteinLlmGenerationCitationOutput

Source information associated with a generated response.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| citedReferences | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​EinsteinLlmGeneration​GenAiCitedReference](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_einstein_llm_generation_gen_ai_cited_reference.htm "Metadata from an input source that is cited in a generated response.")\> | List of metadata for the sources that are cited in the generated response. | 62.0 |
| sourceReferences | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​EinsteinLlmGenAi​SourceReference](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_einstein_llm_generation_gen_ai_source_reference_info.htm "Metadata from a source from a data provider.")\> | List of sources from one or more data providers. | 62.0 |