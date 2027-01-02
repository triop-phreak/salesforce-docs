---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: baa7dbd43dc9d7b6c5a86cbe13c5e72412db48bee1bc43827dda72b4d21c87cb
title: ConnectApi.ManagedContentDeliveryRendition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-managed-content-delivery-rendition.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-delivery-rendition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 109325223cbf8b1cca54e0188eebdc4d01c155cfe7a05731899f67d96968f7d4
products:
  - Salesforce Platform
---

# ConnectApi.ManagedContentDeliveryRendition

Managed content rendition for delivery.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`channelSummary`|[`ConnectApi.​ManagedContent​DeliveryChannel​SummaryRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-delivery-channel-summary.md)|Summary information about the managed content channel.|68.0|
|`contentKey`|String|Globally unique identifier (GUID) for the managed content.|68.0|
|`contentType`|[`ConnectApi.​ManagedContent​TypeSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-type-summary.md)|Type of managed content.|68.0|
|`language`|String|Language of the returned content.|68.0|
|`managedContentId`|String|ID of the managed content.|68.0|
|`renditionBody`|Map\<String, Object>|Rendered content body. The structure varies by rendition type.|68.0|
|`renditionContentType`|[`ConnectApi.​ManagedContent​TypeSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-type-summary.md)|Content type that defines the structure of the rendition body.|68.0|

**See Also**  


-   [getManagedContentRenditionForChannel(channelId, contentKeyOrId, renditionType)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-managedcontentdelivery-static-methods.md#getmanagedcontentrenditionforchannelchannelid-contentkeyorid-renditiontype)
-   [getManagedContentRenditionForChannel(channelId, contentKeyOrId, renditionType, language)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-managedcontentdelivery-static-methods.md#getmanagedcontentrenditionforchannelchannelid-contentkeyorid-renditiontype-language)

