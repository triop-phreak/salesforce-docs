---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 3682ea8cc6ca0bedb08df907f78feb4dbe40920f9aeddd50857fea0c59e79663
title: ConnectApi.TextClassificationsResultOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_text_classifications_results.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_text_classifications_results.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: f8b8833534755837d0f3d3b8358ae032fb7d719b733695925a3641fa03b24405
description: Text classifications result.
---
# ConnectApi.TextClassificationsResultOutputRepresentation

Text classifications result.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| classifications | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.ClassificationsOutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_text_classifications.htm "HTTP headers containing URLs associating text strings and classifications.")\> | List of classifications that each text string was given after analysis. | **59.0** |
| classificationsId | String | Response ID to receive feedback for classification. | **59.0** |