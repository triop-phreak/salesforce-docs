---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 84019032fe552c5787d8cd4ae4d021ff4cf4b974c6f3ab92d6b0ebfe6eaa4d3c
title: ConnectApi.DmoFilter
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_dmo_filter.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_dmo_filter.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 661134f4a4980a65d5260a8bb29163b948e47064ddf6945481d73059eb3bbba5
description: Represents a DMO filter output.
---
# ConnectApi.DmoFilter

Represents a DMO filter output.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| entityFilter | [ConnectApi.BaseComparison](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_base_comparison.htm "Represents the abstract class for a base comparison output.") | Filter for the entity. | 60.0 |
| entityFilterType | String | Type of DMO filter. | 60.0 |
| entityName | String | Entity name of the DMO filter. | 60.0 |
| filterLimit | [ConnectApi.DmoFilterLimit](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_dmo_filter_limit.htm "Represents a DMO filter limit output.") | Limit for the DMO filter. | 60.0 |
| inheritedFilter | [ConnectApi.BaseComparison](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_base_comparison.htm "Represents the abstract class for a base comparison output.") | Inherited filter. | 60.0 |
| inheritedFilterType | String | Type of inherited filter. | 60.0 |
| pathFromActivateOnToContainer | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​QueryPathConfigList](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_query_path_config_list.htm "Represents a list of query path configurations.")\> | Path from the activation to the container. | 60.0 |
| pathFromContainerToEntity | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​QueryPathConfigList](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_query_path_config_list.htm "Represents a list of query path configurations.")\> | Path from the container to the entity. | 60.0 |