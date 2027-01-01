---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: c6e8843ae44650ccf4918e26509355ec26816a2cc2ae93b0cca4f12f3f78a4ac
title: ConnectApi.CdpQueryMetadataEntitiesOutput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_cdp_query_metadata_entities_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cdp_query_metadata_entities_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 875102829e38172db11eb80e84128969944e1d4080cc19d7476be44b688847f3
description: Represents a list of metadata entities.
---
# ConnectApi.CdpQueryMetadataEntitiesOutput

Represents a list of metadata entities.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| done | Boolean | Indicates whether all metadata entities have been retrieved (true) or not (false). | 66.0 |
| metadata | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​QueryMetadataEntityOutput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cdp_query_metadata_entity_output.htm "Represents a metadata entity.")\> | List of metadata entities. | 66.0 |
| nextBatchId | String | ID for the next batch of metadata entities. Present only when done is false. When done is true, this field is omitted from the response. | 66.0 |

#### See Also

- [getMetadataEntities()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_CdpQuery_static_methods.htm#apex_ConnectAPI_CdpQuery_getMetadataEntities_1 "Get a list of metadata entities and retrieve only essential fields to optimize performance at scale.")
- [getMetadataEntities(entityCategory, entityType)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_CdpQuery_static_methods.htm#apex_ConnectAPI_CdpQuery_getMetadataEntities_2 "Get a list of metadata entities and retrieve only essential fields to optimize performance at scale. Specify the entity category and type.")
- [getMetadataEntities(entityCategory, entityType, dataspace)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_CdpQuery_static_methods.htm#apex_ConnectAPI_CdpQuery_getMetadataEntities_3 "Get a list of metadata entities and retrieve only essential fields to optimize performance at scale. Specify the entity category, type, and data space.")