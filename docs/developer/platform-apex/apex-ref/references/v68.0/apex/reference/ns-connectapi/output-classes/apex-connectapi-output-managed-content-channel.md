---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c7fa06b2b4a7bd32862c12a72c8815698fb2a2accd9fa45e7ca1b9f77727c36f
title: ConnectApi.ManagedContentChannel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-managed-content-channel.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-channel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c651af8b4635935252a2d8631e22fb4d3f82b7ef664dd4b4ec9e37af66adcf13
products:
  - Salesforce Platform
---

# ConnectApi.ManagedContentChannel

Managed content channel.

Subclass of [ConnectApi.AbstractManagedContentChannelRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-abstract-managed-content-channel.md) in version 62.0 and later

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`cacheControlMaxAge`|Long|HTTP cache control max age response header for content delivered from the channel.|55.0|
|`channelId`|String|ID of the managed content channel.|48.0–61.0|
|`channelName`|String|Name of the managed content channel.|48.0–61.0|
|`channelType`|[`ConnectApi.ConnectManagedContentChannelType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiconnectmanagedcontentchanneltype)|Type of managed content channel. Values are:<ul><li>`CloudToCloud`—Cloud-to-Cloud integrated channel.</li><li>`Community`—Experience Cloud site channel.</li><li>`ConnectedApp`—Channel served by a connected app.</li><li>`PublicUnauthenticated`—Public channel. All published content is publicly available.</li><li>`UserPermission`—Channel backed by a system permission. All published content is available only to users with the permission.</li><li>`WebApp`—Channel served by a web app.</li></ul>|48.0–61.0|
|`domain`|String|ID or name of the domain assigned to the channel.|52.0–61.0|
|`domainId`|String|ID of the domain assigned to the channel.<br/>In version 52.0 and later, this information is returned in the `domain` property.|50.0–51.0|
|`domainName`|String|Name of the domain assigned to the channel.|50.0–61.0|
|`id`|String|ID of the managed content channel.|62.0|
|`isChannelSearchable`|Boolean|Specifies whether the text contents of the channel are searchable (`true`) or not (`false`).|48.0–61.0|
|`isDedicated​ContentDelivery`|Boolean|Specifies whether the channel has off-core dedicated content delivery enabled (`true`) or not (`false`). Orgs hosted on Hyperforce use off-core dedicated content delivery to deliver content in public channels with high performance and low latency.|63.0|
|`isDomainLocked`|Boolean|Specifies whether the domain is locked and can’t be changed (`true`) or not (`false`).|50.0–61.0|
|`isSearchable`|Boolean|Specifies whether the text contents of the channel are searchable (`true`) or not (`false`).|62.0|
|`managedContent​ChannelDomain`|[`ConnectApi.​ManagedContent​ChannelDomain​Representation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-channel-domain.md)|Domain associated with the channel.|62.0|
|`mediaCacheControl​MaxAge`|Long|HTTP cache control max age response header for media delivered from the channel.|57.0|
|`name`|String|Name of the managed content channel.|62.0|
|`targetId`|String|ID of the target associated with the channel.|62.0|
|`type`|[`ConnectApi.ConnectManagedContentChannelType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiconnectmanagedcontentchanneltype)|Type of managed content channel. Values are:<ul><li>`CloudToCloud`—Cloud-to-Cloud integrated channel.</li><li>`Community`—Experience Cloud site channel.</li><li>`ConnectedApp`—Channel served by a connected app.</li><li>`PublicUnauthenticated`—Public channel. All published content is publicly available.</li><li>`UserPermission`—Channel backed by a system permission. All published content is available only to users with the permission.</li><li>`WebApp`—Channel served by a web app.</li></ul>|62.0|

**See Also**  


-   [ConnectApi.ManagedContentChannelCollection](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-managed-content-channel-collection.md)
-   [postManagedContentChannel(ManagedContentCreateInputParam)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-managedcontentchannels-static-methods.md#postmanagedcontentchannelmanagedcontentcreateinputparam)
-   [getManagedContentChannel(channelId)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-managedcontentchannels-static-methods.md#getmanagedcontentchannelchannelid)
-   [patchManagedContentChannel(channelId, ManagedContentChannelInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-managedcontentchannels-static-methods.md#patchmanagedcontentchannelchannelid-managedcontentchannelinput)

