---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 42e034a272550643313b6203c0404096668aa2e5f6f12cf45e00d82ce4af41f7
title: ConnectApi.DMOFilterInput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_d_m_o_filter.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_d_m_o_filter.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: d95bc100efdfccdbac829e273c32e41e0b85e1944622e42f40b08088f0ec51e7
description: Represents the DMO filter input.
---
# ConnectApi.DMOFilterInput

Represents the DMO filter input.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| entityFilter | [BaseComparisonInputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_base_comparison.htm "Represents the base comparison input.") | Entity filter. |  | 60.0 |
| entityFilterType | String | Type of the entity filter. |  | 60.0 |
| entityName | String | Name of the entity. |  | 60.0 |
| filterLimit | [DmoFilterLimitInputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_dmo_filter_limit.htm "Represents the DMO filter limit input.") | Filter limit. |  | 60.0 |
| inheritedFilter | [BaseComparisonInputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_base_comparison.htm "Represents the base comparison input.") | Inherited filter. |  | 60.0 |
| inheritedFilterType | String | Type of the inherited filter. |  | 60.0 |
| queryPathConfigForActivateOnToContainer | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")< [ConnectApi.QueryPathInputConfig\>](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_query_path_config.htm "Represents the query path configuration input.") | Path from the activation to the container. |  | 60.0 |
| queryPathConfigFromContainerToEntity | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")< [ConnectApi.QueryPathInputConfig\>](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_query_path_config.htm "Represents the query path configuration input.") | Path from the container to the entity. |  | 60.0 |