---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 78d744c8a8b6f59c13c2e333b15146e777da210632ba6fa00d92628ecbc1deae
title: ConnectApi.ManagedContentDeliveryChannelRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-managed-content-delivery-channel.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-delivery-channel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ef67815536cb5eedaa380b49cd61b55b658c010d07791fadb2236f2a41ade846
products:
  - Salesforce Platform
---

# ConnectApi.ManagedContentDeliveryChannelRepresentation

Managed content delivery channel.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`domain`|String|Domain assigned to the managed content channel.|62.0|
|`domainName`|String|Name of the domain assigned to the managed content channel.|62.0|
|`id`|String|ID of the managed content channel.|62.0|
|`isDedicated​ContentDelivery`|Boolean|Specifies whether the channel has off-core dedicated content delivery enabled (`true`) or not (`false`). Orgs hosted on Hyperforce use off-core dedicated content delivery to deliver content in public channels with high performance and low latency.|63.0|
|`isDomainLocked`|Boolean|Specifies whether the channel’s domain is locked and can’t be changed (`true`) or not (`false`).|62.0|
|`isSearchable`|Boolean|Specifies whether the text of the channel's contents is searchable (`true`) or not (`false`).|62.0|
|`name`|String|Name of the managed content channel.|62.0|
|`type`|[`ConnectApi.ConnectManagedContentChannelType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiconnectmanagedcontentchanneltype)|Type of managed content channel. Values are:<ul><li>`CloudToCloud`—Cloud-to-Cloud integrated channel.</li><li>`Community`—Experience Cloud site channel.</li><li>`ConnectedApp`—Channel served by a connected app.</li><li>`PublicUnauthenticated`—Public channel. All published content is publicly available.</li><li>`UserPermission`—Channel backed by a system permission. All published content is available only to users with the permission.</li><li>`WebApp`—Channel served by a web app.</li></ul>|62.0|

**See Also**  


-   [getManagedContentDeliveryChannel(channelId)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-managedcontentdelivery-static-methods.md#getmanagedcontentdeliverychannelchannelid)

