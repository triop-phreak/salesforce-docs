---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 38125144e6b3b5c1066c4df5ed8645bf91df571b096f18b47644add879d6b686
title: ConnectApi.ManagedContentSpaceChannelInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-managed-content-space-channel.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-managed-content-space-channel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 62b429ebf7bc4c0e545af9db41a87481b1d6b033d4992e286e47d2ec69ea9156
products:
  - Salesforce Platform
---

# ConnectApi.ManagedContentSpaceChannelInputRepresentation

Channel to add or remove from a managed content space.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`channelId`|String|ID of the channel to add or remove from the managed content space.|Required|62.0|
|`operation`|[`ConnectApi.ConnectManagedContentSpaceChannelOperationEnum`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiconnectmanagedcontentspacechanneloperationenum)|Operation to perform on the channel and managed content space.<ul><li>`Add`—Add a channel to a managed content space.</li><li>`Remove`—Remove a channel from a managed content space.</li></ul>|Required|62.0|

**See Also**  


-   [ConnectApi.ManagedContentSpaceChannelsInputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-managed-content-space-channels.md)

