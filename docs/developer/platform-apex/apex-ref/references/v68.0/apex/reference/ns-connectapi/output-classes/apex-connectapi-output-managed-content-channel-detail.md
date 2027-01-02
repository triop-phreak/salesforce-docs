---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 15a948bd496a0527203332af4a97198fb0bfc157c3f5b63bb2e5b90e95c3aa0b
title: ConnectApi.ManagedContentChannelDetail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-managed-content-channel-detail.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-channel-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3e764b85b65827ed7d684e1698b253c6faa566942cb8db7471b0604cb5506713
products:
  - Salesforce Platform
---

# ConnectApi.ManagedContentChannelDetail

Managed content channel detail.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`channelId`|String|ID of the managed content channel.|54.0–61.0|
|`channelName`|String|Name of the managed content channel.|54.0–61.0|
|`channelType`|[`ConnectApi.ConnectManagedContentChannelType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiconnectmanagedcontentchanneltype)|Type of managed content channel. Values are:<ul><li>`CloudToCloud`—Cloud-to-Cloud integrated channel.</li><li>`Community`—Experience Cloud site channel.</li><li>`ConnectedApp`—Channel served by a connected app.</li><li>`PublicUnauthenticated`—Public channel. All published content is publicly available.</li><li>`UserPermission`—Channel backed by a system permission. All published content is available only to users with the permission.</li><li>`WebApp`—Channel served by a web app.</li></ul>|54.0–61.0|
|`domain`|String|Domain assigned to the managed content channel.|54.0–61.0|
|`domainName`|String|Name of the domain assigned to the managed content channel.|54.0–61.0|
|`isChannelSearchable`|Boolean|Specifies whether the text of the channel's contents is searchable (`true`) or not (`false`).|54.0–61.0|
|`isDomainLocked`|Boolean|Specifies whether the channel’s domain is locked and can’t be changed (`true`) or not (`false`).|54.0–61.0|

