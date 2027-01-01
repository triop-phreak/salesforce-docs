---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: e46dea08130d47386e4602b63b5d99dbf6b871d2b824c7df51fc6d0c6f81880e
title: ConnectApi.ManagedContentVersion
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_managed_content_version.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_version.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 470dad780b47237f39db350cd38f4e69681176b1c86e15ee50ef3a4076347f07
description: Managed content version.
---
# ConnectApi.ManagedContentVersion

Managed content version.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| associations | [ConnectApi.​ManagedContent​Associations](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_associations.htm "Content topics associated with managed content.") | Content topics associated with the managed content. | 47.0 |
| contentKey | String | Content key of the managed content. | 51.0 |
| contentNodes | [Map](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_methods_system_map "Contains methods for the Map collection type.")<String, [ConnectApi.​ManagedContent​NodeValue](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_node_value.htm "Managed content node.")\> | Map of content nodes. | 47.0 |
| contentUrlName | String | Content URL name of the managed content version. | 48.0 |
| language | String | Language of the managed content version. | 48.0 |
| managedContentId | String | ID of the managed content. | 47.0 |
| publishedDate | Datetime | Date when the managed content version was last published. | 47.0 |
| title | String | Title of the managed content version. | 47.0 |
| type | String | Type of managed content version. | 47.0 |
| typeLabel | String | Type label of the managed content type. | 47.0 |
| unauthenticatedUrl | String | Unauthenticated delivery URL. | 50.0 |

#### See Also

- [ConnectApi.ManagedContentVersionCollection](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_version_collection.htm "Collection of managed content versions.")