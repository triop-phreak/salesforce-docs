---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3e73718a326d66eb1078be5ca8e5e07429f098e07c506e1cbb97963ce6e70857
title: ConnectApi.ManagedContentSpaceChannelRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-managed-content-space-channel.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-space-channel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 24298d178d9f7ce0a1ade727777409401f7be0a4977655e105fa26c029016599
products:
  - Salesforce Platform
---

# ConnectApi.ManagedContentSpaceChannelRepresentation

Managed content space channel.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`channelSummary`|[`ConnectApi.​ManagedContent​ChannelSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-channel-summary.md)|Information about the managed content space channel.|62.0|
|`createdBy`|[`ConnectApi.​ManagedContent​UserSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-user-summary.md)|Information about the user who created the managed content space channel.|62.0|
|`createdDate`|Datetime|Date when the managed content space channel was created.|62.0|
|`status`|[`ConnectApi.ConnectManagedContentSpaceChannelStatus`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiconnectmanagedcontentspacechannelstatus)|Status of the add or remove operation for a channel and managed content space.<ul><li>`Added`—Channel was added to the managed content space.</li><li>`Failed`—Add or remove operation failed.</li><li>`Pending`—Add or remove operation is pending.</li><li>`Removed`—Channel was removed from the managed content space.</li></ul>|62.0|

**See Also**  


-   [ConnectApi.ManagedContentSpaceChannelsRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-managed-content-space-channels.md)

