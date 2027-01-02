---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 724362b1257458b95afed20188c43b8ee0fcb380a222a37867e6a419f997353e
title: ConnectApi.ManagedContentDeliveryDocument
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-managed-content-delivery-document.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-delivery-document.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8cf7b47516caecf5123a0be72869db4988232cd29b07692e8c796049e537c3e2
products:
  - Salesforce Platform
---

# ConnectApi.ManagedContentDeliveryDocument

Managed content in delivery scope.

Subclass of [ConnectApi.AbstractManagedContentDeliveryDocument](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-abstract-managed-content-delivery-document.md) in version 55.0 and later. Properties with an available version of 54.0 only are included in [ConnectApi.AbstractManagedContentDeliveryDocument](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-abstract-managed-content-delivery-document.md) in version 55.0 and later.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`channelInfo`|[`ConnectApi.​ManagedContent​ChannelSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-channel-summary.md)|Information about the managed content channel.|54.0–61.0|
|`channelSummary`|[`ConnectApi.​ManagedContent​DeliveryChannel​SummaryRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-delivery-channel-summary.md)|Summary information about the managed content delivery channel.|62.0|
|`contentBody`|[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String, Object>|Map of properties of the managed content with their values.|54.0|
|`contentKey`|String|Globally unique identifier (GUID) for the managed content.|54.0 only|
|`contentType`|[`ConnectApi.​ManagedContent​TypeSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-type-summary.md)|Type of managed content.|54.0 only|
|`language`|String|Language locale of the managed content.|54.0 only|
|`managedContentId`|String|ID of the managed content.|54.0 only|
|`publishedDate`|Datetime|Most recent publish date of the managed content.|54.0 only|
|`references`|[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String, [`ConnectApi.​AbstractManaged​ContentReference`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-abstract-managed-content-reference.md)>|Map of references with `contentKey` as the key.|54.0|
|`referencesList`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​AbstractManaged​ContentReference`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-abstract-managed-content-reference.md)>|List of references.|54.0|
|`title`|String|Title of the managed content.|54.0 only|
|`unauthenticatedUrl`|String|Public URL for the managed content.|54.0 only|
|`urlName`|String|URL name of the managed content.|54.0 only|

**See Also**  


-   [ConnectApi.ManagedContentDeliveryDocumentCollection](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-managed-content-delivery-document-collection.md)

