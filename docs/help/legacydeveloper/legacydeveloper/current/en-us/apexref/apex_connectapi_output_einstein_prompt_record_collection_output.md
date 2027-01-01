---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 9a7b116b093f7660c4712faefa8f75aa63714a9cd2d74cdee1025a3ee7e56a8e
title: ConnectApi.EinsteinPromptRecordCollectionOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_einstein_prompt_record_collection_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_einstein_prompt_record_collection_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 01c2b9d64788b6ad2377b2aee660a75a078b15aeb6bd413d9a347e009b48c800
description: List of prompt template records.
---
# ConnectApi.EinsteinPromptRecordCollectionOutputRepresentation

List of prompt template records.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| hasMoreRecords | Boolean | Specifies whether the query returned more prompt template records (true) or not (false). | 62.0 |
| promptRecords | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​EinsteinPrompt​RecordRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_einstein_prompt_record.htm "Prompt template record.")\> | List of prompt template records returned. | 62.0 |
| totalPromptRecords | Integer | Number of prompt template records returned. | 62.0 |