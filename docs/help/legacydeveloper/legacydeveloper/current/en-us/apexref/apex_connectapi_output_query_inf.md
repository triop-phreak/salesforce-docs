---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 601318c5eadddebf913a54d0711b5c7488f1dcc5fe5a7f8dbcdadc6af7de62a6
title: ConnectApi.QueryInfo
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_query_inf.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_query_inf.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6915c64331c4e05c1f97713d7a0a5b742a926574b2da4d4fa9faf3f124ae968d
description: Query execution information.
---
# ConnectApi.QueryInfo

Query execution information.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| queryId | String | Unique identifier assigned to a search query to enable tracking usage and analysis of user interactions with search results. | 65.0 |
| sobjects | [Map](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_methods_system_map "Contains methods for the Map collection type.")<String, [ConnectApi.​ObjectQueryInfo](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_object_query_inf.htm "Search query metadata related to the object.")\> | Query execution information for the object. | 64.0 |
| status | [ConnectApi.​SearchStatus](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_statu.htm "Provides status on the object search.") | Status on the object search such as error messages and warnings. | 64.0 |