---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: b4cb613cd8684edb1225dc464cb9c9328d6ee5c28fdc394c5334abf20928df33
title: ConnectApi.DataCategoryMetadata
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_data_category_metadat.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_data_category_metadat.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: ea1b60d86678c6f2fd76f73130620bee26c0799aa9d40a91177df474b18a5d4f
description: Data category metadata for the object.
---
# ConnectApi.DataCategoryMetadata

Data category metadata for the object.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| groupName | String | Group name of the data category. | 63.0 |
| label | String | Label of the data category. | 63.0 |
| values | [Map](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_methods_system_map "Contains methods for the Map collection type.")<String, [ConnectApi.​DataCategory​ValueMetadata](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_data_category_value_metadat.htm "Data category values for the object's data category.")\> | Map of values for the current data category. | 63.0 |

#### See Also

- [ConnectApi.ObjectMetadata](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_object_metadat.htm "Search metadata related to the object.")