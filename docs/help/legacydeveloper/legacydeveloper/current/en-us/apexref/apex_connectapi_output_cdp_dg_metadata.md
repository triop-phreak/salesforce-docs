---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 32946609d107d7d4eb9d17a9984b72fa09ad2be82b50ad0f597cacedc2b73421
title: ConnectApi.CdpDgMetadata
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_cdp_dg_metadata.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cdp_dg_metadata.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2f428c61b9cb54e55cb9a8d7779403ebdbda1a034cecf26887634535e5c7c216
description: Represents metadata from one or more data graphs.
---
# ConnectApi.CdpDgMetadata

Represents metadata from one or more data graphs.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| dataGraphMetadata | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.CdpQueryDataGraphMetadata](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cdp_query_data_graph_metadata.htm "Represents metadata for a data graph.")\> | List of metadata from data graphs. | 59.0 |

#### See Also

- [getDataGraphMetadata()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_CdpQuery_static_methods.htm#apex_ConnectAPI_CdpQuery_getDataGraphMetadata_1 "Retrieve metadata from all data graphs in the default data space. Retrieves data from both standard and real-time data graphs.")
- [getDataGraphMetadata(dataGraphEntityName)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_CdpQuery_static_methods.htm#apex_ConnectAPI_CdpQuery_getDataGraphMetadata_2 "Retrieve metadata from a specified data graph in the default data space. Retrieves data from both standard and real-time data graphs.")
- [getDataGraphMetadata(dataGraphEntityName, dataspace)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_CdpQuery_static_methods.htm#apex_ConnectAPI_CdpQuery_getDataGraphMetadata_3 "Retrieve metadata from a specified data graph in a specified data space. Retrieves data from both standard and real-time data graphs.")