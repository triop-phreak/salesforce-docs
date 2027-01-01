---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: d6d19b6aabe21d28191038ebf8f5e2217237490a9de8f6b047d6157827fa5d08
title: ConnectApi.ManagedContentDeliveryDocumentCollection
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_managed_content_delivery_document_collection.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_delivery_document_collection.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7d30cb746ec61e9712c56e673624a1d529b82483ec77ceef52c1d5a48b7cf4a6
description: Managed content delivery document collection.
---
# ConnectApi.ManagedContentDeliveryDocumentCollection

Managed content delivery document collection.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| channelInfo | [ConnectApi.​ManagedContent​ChannelSummary](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_channel_summary.htm "Managed content channel.") | Information about the managed content channel. | 55.0–61.0 |
| channelSummary | [ConnectApi.​ManagedContent​DeliveryChannel​SummaryRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_delivery_channel_summary.htm "Summary information of a managed content delivery channel.") | Summary information about the managed content delivery channel. | 62.0 |
| contents | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​AbstractManaged​ContentDelivery​Document](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_abstract_managed_content_delivery_document.htm "Managed content delivery document.")\> | List of managed content delivery documents. | 55.0 |
| currentPageUrl | String | URL to the current page of managed content records. | 55.0 |
| nextPageUrl | String | URL to the next page of managed content records. | 55.0 |
| previousPageUrl | String | URL to the previous page of managed content records. | 55.0 |
| references | [Map](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_methods_system_map "Contains methods for the Map collection type.")<String, [ConnectApi.​AbstractManaged​ContentReference](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_abstract_managed_content_reference.htm "Managed content reference.")\> | Map of references with contentKey as the key. | 55.0 |
| referencesList | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​AbstractManaged​ContentReference](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_abstract_managed_content_reference.htm "Managed content reference.")\> | List of references. | 55.0 |