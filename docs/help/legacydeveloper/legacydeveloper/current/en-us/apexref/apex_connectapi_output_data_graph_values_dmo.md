---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 4f194948dc131cd42993bb2e4d2de08057b6dcbb3cabf4909642a8ece7cc860d
title: ConnectApi.DataGraphValuesDmo
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_data_graph_values_dmo.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_data_graph_values_dmo.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d84ef00e5551054cd18c5342f9aa61b0caed8c4ddb74aa2ad1b2461567e0d34
description: Represents data about the Data Model Object (DMO) that contains the JSON records for the data graph.
---
# ConnectApi.DataGraphValuesDmo

Represents data about the Data Model Object (DMO) that contains the JSON records for the data graph.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| developerName | String | Developer name of the DMO. | 61.0 |
| fields | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.DataGraphValuesDmoField](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_data_graph_values_dmo_field.htm "Represents the fields of the Data Model Object (DMO) that contains the JSON records for the data graph.")\> | List of fields for the DMO. | 59.0 |