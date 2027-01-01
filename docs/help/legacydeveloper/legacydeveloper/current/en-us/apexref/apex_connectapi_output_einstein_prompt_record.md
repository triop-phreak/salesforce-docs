---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: b47febf12ef3e6e83a8ad45ca86c2b39234bdf58185621ae0639f2161f93943d
title: ConnectApi.EinsteinPromptRecordRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_einstein_prompt_record.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_einstein_prompt_record.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: a628a9ac7dcd19f03caa1e5b4b30ebf02ba507b8c1c228dccf6a5ef9b660d45e
description: Prompt template record.
---
# ConnectApi.EinsteinPromptRecordRepresentation

Prompt template record.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| apiName | String | API name of the prompt template record. | 62.0 |
| childRelationships | [Map](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_methods_system_map "Contains methods for the Map collection type.")<String, [ConnectApi.​EinsteinPrompt​RecordRepresentation](# "Prompt template record.")\> | Map of prompt template name and prompt template records that are versions of the prompt template. | 62.0 |
| fields | [Map](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_methods_system_map "Contains methods for the Map collection type.")<String, [ConnectApi.​EinsteinPrompt​RecordField​Representation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_einstein_prompt_record_field.htm "Field values for a prompt template record field.")\> | Map of field name and prompt template record fields. | 62.0 |
| id | String | ID of the prompt template record. | 62.0 |
| isStandard | Boolean | Specifies whether the prompt template record is a standard prompt template (true) or user-created prompt template (false). | 62.0 |