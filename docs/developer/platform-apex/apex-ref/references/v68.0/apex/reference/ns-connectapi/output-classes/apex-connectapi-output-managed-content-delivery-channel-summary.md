---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 266b9e0b3681618eace622de753063bb57554e9548e63097a170d57db87ac7b4
title: ConnectApi.ManagedContentDeliveryChannelSummaryRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-managed-content-delivery-channel-summary.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-delivery-channel-summary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 602f2452a3ab21b1d9592384df0924a0d852fe667739c6220f2282b54217119f
products:
  - Salesforce Platform
---

# ConnectApi.ManagedContentDeliveryChannelSummaryRepresentation

Summary information of a managed content delivery channel.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`domainUrl`|String|Domain URL of the channel.|62.0|
|`id`|String|ID of the managed content delivery channel.|62.0|
|`name`|String|Name of the managed content channel.|62.0|
|`resourceUrl`|String|Resource URL to complete information of the channel.|62.0|
|`target`|[`ConnectApi.​ManagedContent​ChannelTarget​Summary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-channel-target-entity-summary.md)|Target site associated with the channel.|62.0|
|`type`|[`ConnectApi.ConnectManagedContentChannelType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiconnectmanagedcontentchanneltype)|Type of managed content channel. Values are:<ul><li>`CloudToCloud`—Cloud-to-Cloud integrated channel.</li><li>`Community`—Experience Cloud site channel.</li><li>`ConnectedApp`—Channel served by a connected app.</li><li>`PublicUnauthenticated`—Public channel. All published content is publicly available.</li><li>`UserPermission`—Channel backed by a system permission. All published content is available only to users with the permission.</li><li>`WebApp`—Channel served by a web app.</li></ul>|62.0|

**See Also**  


-   [ConnectApi.ManagedContentDeliveryDocumentCollection](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-managed-content-delivery-document-collection.md)
-   [ConnectApi.ManagedContentDeliveryDocument](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-managed-content-delivery-document.md)
-   [ConnectApi.ManagedContentCollectionItems](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-managed-content-collection-items.md)
-   [ConnectApi.ManagedContentDeliveryRendition](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-managed-content-delivery-rendition.md)

