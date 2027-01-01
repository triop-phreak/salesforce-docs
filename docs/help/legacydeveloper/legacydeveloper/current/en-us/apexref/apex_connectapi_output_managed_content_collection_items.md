---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: f7936d2399b442d14ad23b4b845146e7c884d8b5456da3bcfe472102b47cae03
title: ConnectApi.ManagedContentCollectionItems
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_managed_content_collection_items.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_collection_items.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab667e22e4cef00a5a583c90628d24e7b6442499efdbc2ff25cfcf8e9eb71a9a
description: Managed content collection Items.
---
# ConnectApi.ManagedContentCollectionItems

Managed content collection Items.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| channelInfo | [ConnectApi.​ManagedContent​ChannelSummary](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_channel_summary.htm "Managed content channel.") | Information about the managed content channel. | 56.0–61.0 |
| channelSummary | [ConnectApi.​ManagedContent​DeliveryChannel​SummaryRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_delivery_channel_summary.htm "Summary information of a managed content delivery channel.") | Summary information about the managed content delivery channel. | 62.0 |
| collectionKey | String | Unique identifier for the collection. | 56.0 |
| collectionType | [ConnectApi.​ManagedContent​TypeSummary](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_type_summary.htm "Managed content type.") | Type of collection. | 56.0 |
| currentPageUrl | String | URL to the current page. | 63.0 |
| id | String | ID of the collection. | 56.0 |
| items | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​ManagedContent​CollectionItem](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_collection_item.htm "Managed content collection item.")\> | List of collection Items. | 56.0 |
| language | String | Language locale of the collection. | 56.0 |
| nextPageUrl | String | URL to the next page. | 63.0 |
| previousPageUrl | String | URL to the previous page. | 63.0 |
| publishedDate | Datetime | Most recent publish date of the collection. | 56.0 |
| title | String | Title of the collection. | 56.0 |
| total | Integer | Total number of items in the current collection detail page. | 56.0 |
| urlName | String | URL name of the collection. | 56.0 |

#### See Also

- [getCollectionItemsForChannel(channelId, collectionKeyOrId, language)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ManagedContentDelivery_static_methods.htm#apex_ConnectAPI_ManagedContentDelivery_getCollectionItemsForChannel_1 "Get collection items for a channel.")
- [getCollectionItemsForSite(siteId, collectionKeyOrId, language)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ManagedContentDelivery_static_methods.htm#apex_ConnectAPI_ManagedContentDelivery_getCollectionItemsForSite_2 "Get collection items for an Experience Cloud site.")