---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1e88ff952766063ae8308fdc3ce853d2a7b5f796b405c458021dd80811faf484
title: ConnectApi.ManagedContentChannelUpdateRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-managed-content-channel-update-representatio.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-managed-content-channel-update-representatio.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5dd0b8f86361d64f3f78f46094ac98b96722d46c0c1b1b1ac9065c8ed16ac5c6
products:
  - Salesforce Platform
---

# ConnectApi.ManagedContentChannelUpdateRepresentation

Input class to update a managed content channel.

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

**See Also**  


-   [patchManagedContentChannel(channelId, ManagedContentChannelInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-managedcontentchannels-static-methods.md#patchmanagedcontentchannelchannelid-managedcontentchannelinput)

