---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9b6777a05111821c676ee98f7fa45cb663db54cb407a2220db13478a3f99cc10
title: ConnectApi.ManagedContentChannelCreateRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-managed-content-channel-create-representatio.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-managed-content-channel-create-representatio.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0f1f2badca627214fc43ba64987329990ece972ae6c769346249c3ac123ca81f
products:
  - Salesforce Platform
---

# ConnectApi.ManagedContentChannelCreateRepresentation

Input class to create a managed content channel.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`cacheControlMax​Age`|Long|Cache control max age value in seconds.|Optional|62.0|
|`domain`|String|ID or name of the domain assigned to the public channel.|Optional|62.0|
|`isDedicated​ContentDelivery`|Boolean|Specifies whether the channel has off-core dedicated content delivery enabled (`true`) or not (`false`). Orgs hosted on Hyperforce use off-core dedicated content delivery to deliver content in public channels with high performance and low latency.|Optional|63.0|
|`isDomainLocked`|Boolean|Specifies whether the domain is locked and can’t be changed (`true`) or not (`false`).|Optional|62.0|
|`isSearchable`|Boolean|Specifies whether the text contents of the channel are searchable (`true`) or not (`false`).|Optional|62.0|
|`mediaCacheControl​MaxAge`|Long|Media cache control max age value in seconds.|Optional|62.0|
|`name`|String|Name of the managed content channel.|Required|62.0|
|`targetId`|String|ID of the target associated with the managed content channel.|Required for all channel types except `Public​Unauthenticated`|62.0|
|`type`|[`ConnectApi.ConnectManagedContentChannelType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiconnectmanagedcontentchanneltype)|Type of managed content channel. Values are:<ul><li>`CloudToCloud`—Cloud-to-Cloud integrated channel.</li><li>`Community`—Experience Cloud site channel.</li><li>`ConnectedApp`—Channel served by a connected app.</li><li>`PublicUnauthenticated`—Public channel. All published content is publicly available.</li><li>`UserPermission`—Channel backed by a system permission. All published content is available only to users with the permission.</li><li>`WebApp`—Channel served by a web app.</li></ul>|Required|62.0|

**See Also**  


-   [postManagedContentChannel(ManagedContentCreateInputParam)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-managedcontentchannels-static-methods.md#postmanagedcontentchannelmanagedcontentcreateinputparam)

