---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 10cbc80cd9b9b24c91021f9ba55148b624aa8d146f4b03452aba397c6dbcaedb
title: ConnectApi.ManagedContentCollectionMetadata
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-managed-content-collection-metadata.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-collection-metadata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bfa050d44a31fff0e38d4a0da37a1a5193eaa47e812be8dc9a5b60ce924f7066
products:
  - Salesforce Platform
---

# ConnectApi.ManagedContentCollectionMetadata

Collection metadata.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`channelInfo`|[`ConnectApi.​ManagedContent​ChannelSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-channel-summary.md)|Contextual information of the channel.|56.0–61.0|
|`channelSummary`|[`ConnectApi.​ManagedContent​DeliveryChannel​SummaryRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-delivery-channel-summary.md)|Summary information about the managed content delivery channel.|62.0|
|`collectionKey`|String|Unique identifier of the collection.|56.0|
|`collectionMetadata`|[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String, Object>|Basic metadata of the collection.|56.0|
|`collectionType`|[`ConnectApi.​ManagedContent​TypeSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-type-summary.md)|Type of collection.<br/>In version 56.0 and later, only the manual collection type is supported.|56.0|
|`id`|String|ID of the collection.|56.0|
|`language`|String|Language of the collection.|56.0|
|`publishedDate`|Datetime|Most recent publish date of the collection.|56.0|
|`schema`|[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String, Object>|Expanded type metadata of the collection.|56.0|
|`title`|String|Title of the collection.|56.0|
|`urlName`|String|Content URL name of the collection.|56.0|

