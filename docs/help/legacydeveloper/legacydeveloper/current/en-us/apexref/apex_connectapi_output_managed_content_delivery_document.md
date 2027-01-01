---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 6c2cd4caf3abed8ee904cd6ef3a340f935890eeeb8c3c451eb025a622a424d51
title: ConnectApi.ManagedContentDeliveryDocument
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_managed_content_delivery_document.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_delivery_document.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 168f68ba4627e29f976d7b90cbdda229e34da53dc3eed4749f05bb937637cd23
description: Managed content in delivery scope.
---
# ConnectApi.ManagedContentDeliveryDocument

Managed content in delivery scope.

Subclass of [ConnectApi.AbstractManagedContentDeliveryDocument](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_abstract_managed_content_delivery_document.htm "Managed content delivery document.") in version 55.0 and later. Properties with an available version of 54.0 only are included in [ConnectApi.AbstractManagedContentDeliveryDocument](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_abstract_managed_content_delivery_document.htm "Managed content delivery document.") in version 55.0 and later.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| channelInfo | [ConnectApi.​ManagedContent​ChannelSummary](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_channel_summary.htm "Managed content channel.") | Information about the managed content channel. | 54.0–61.0 |
| channelSummary | [ConnectApi.​ManagedContent​DeliveryChannel​SummaryRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_delivery_channel_summary.htm "Summary information of a managed content delivery channel.") | Summary information about the managed content delivery channel. | 62.0 |
| contentBody | [Map](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_methods_system_map "Contains methods for the Map collection type.")<String, Object> | Map of properties of the managed content with their values. | 54.0 |
| contentKey | String | Globally unique identifier (GUID) for the managed content. | 54.0 only |
| contentType | [ConnectApi.​ManagedContent​TypeSummary](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_type_summary.htm "Managed content type.") | Type of managed content. | 54.0 only |
| language | String | Language locale of the managed content. | 54.0 only |
| managedContentId | String | ID of the managed content. | 54.0 only |
| publishedDate | Datetime | Most recent publish date of the managed content. | 54.0 only |
| references | [Map](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_methods_system_map "Contains methods for the Map collection type.")<String, [ConnectApi.​AbstractManaged​ContentReference](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_abstract_managed_content_reference.htm "Managed content reference.")\> | Map of references with contentKey as the key. | 54.0 |
| referencesList | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​AbstractManaged​ContentReference](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_abstract_managed_content_reference.htm "Managed content reference.")\> | List of references. | 54.0 |
| title | String | Title of the managed content. | 54.0 only |
| unauthenticatedUrl | String | Public URL for the managed content. | 54.0 only |
| urlName | String | URL name of the managed content. | 54.0 only |

#### See Also

- [ConnectApi.ManagedContentDeliveryDocumentCollection](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_delivery_document_collection.htm "Managed content delivery document collection.")