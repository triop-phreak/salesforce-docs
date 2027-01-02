---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 54d8bc8f00560828b0967394fb8d81b11f5c0366eb9e40fa33cef0ce139d171c
title: ConnectApi.ManagedContentCollectionItems
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-managed-content-collection-items.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-collection-items.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cf30b3a66e2b5a813b01555b743856e7c1c7f79f1742094c8c4d05cb80567dae
products:
  - Salesforce Platform
---

# ConnectApi.ManagedContentCollectionItems

Managed content collection Items.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`channelInfo`|[`ConnectApi.​ManagedContent​ChannelSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-channel-summary.md)|Information about the managed content channel.|56.0–61.0|
|`channelSummary`|[`ConnectApi.​ManagedContent​DeliveryChannel​SummaryRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-delivery-channel-summary.md)|Summary information about the managed content delivery channel.|62.0|
|`collectionKey`|String|Unique identifier for the collection.|56.0|
|`collectionType`|[`ConnectApi.​ManagedContent​TypeSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-type-summary.md)|Type of collection.|56.0|
|`currentPageUrl`|String|URL to the current page.|63.0|
|`id`|String|ID of the collection.|56.0|
|`items`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​ManagedContent​CollectionItem`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-collection-item.md)>|List of collection Items.|56.0|
|`language`|String|Language locale of the collection.|56.0|
|`nextPageUrl`|String|URL to the next page.|63.0|
|`previousPageUrl`|String|URL to the previous page.|63.0|
|`publishedDate`|Datetime|Most recent publish date of the collection.|56.0|
|`title`|String|Title of the collection.|56.0|
|`total`|Integer|Total number of items in the current collection detail page.|56.0|
|`urlName`|String|URL name of the collection.|56.0|

**See Also**  


-   [getCollectionItemsForChannel(channelId, collectionKeyOrId, language)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-managedcontentdelivery-static-methods.md#getcollectionitemsforchannelchannelid-collectionkeyorid-language)
-   [getCollectionItemsForSite(siteId, collectionKeyOrId, language)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-managedcontentdelivery-static-methods.md#getcollectionitemsforsitesiteid-collectionkeyorid-language)

