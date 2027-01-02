---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d827a6823a3bdbdbf626b2b4c3866ccb34f62ed63826ad90e0539757948f4ee2
title: ConnectApi.ManagedContentChannelSummary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-managed-content-channel-summary.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-channel-summary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b50f96b79254faea8464bd77ed4bf84cb6ebeaf3fa9abe73e79f095c44206451
products:
  - Salesforce Platform
---

# ConnectApi.ManagedContentChannelSummary

Managed content channel.

Subclass of [ConnectApi.AbstractManagedContentChannelRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-abstract-managed-content-channel.md) in version 62.0 and later

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`domainUrl`|String|Domain URL of the channel.|55.0–61.0|
|`id`|String|ID of the managed content channel.|62.0|
|`name`|String|Name of the managed content channel.|54.0|
|`resourceUrl`|String|Resource URL to complete information of the channel.|54.0–61.0|
|`target`|[`ConnectApi.​ManagedContent​ChannelTarget​Summary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-channel-target-entity-summary.md)|Target site associated with the channel.|54.0–61.0|
|`type`|[`ConnectApi.ConnectManagedContentChannelType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiconnectmanagedcontentchanneltype)|Type of managed content channel. Values are:<ul><li>`CloudToCloud`—Cloud-to-Cloud integrated channel.</li><li>`Community`—Experience Cloud site channel.</li><li>`ConnectedApp`—Channel served by a connected app.</li><li>`PublicUnauthenticated`—Public channel. All published content is publicly available.</li><li>`UserPermission`—Channel backed by a system permission. All published content is available only to users with the permission.</li><li>`WebApp`—Channel served by a web app.</li></ul>|62.0|
|`url`|String|URL to the channel resource.|62.0|

**See Also**  


-   [ConnectApi.ManagedContentDeliveryDocument](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-managed-content-delivery-document.md)
-   [ConnectApi.ManagedContentCollectionItems](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-managed-content-collection-items.md)
-   [ConnectApi.ManagedContentDeliveryDocumentCollection](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-managed-content-delivery-document-collection.md)

