---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aad8a6690f3a8b72b5573f2904ac66c8e46a3e72d314bdd387d7a7bae590ff6d
title: ConnectApi.ManagedContentSpaceChannelsRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-managed-content-space-channels.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-space-channels.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 37a909e75cca4cce0b906b10549aecbeb5ab730064f8a693c037cd64c0046d03
products:
  - Salesforce Platform
---

# ConnectApi.ManagedContentSpaceChannelsRepresentation

List of managed content space channels.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`currentPageUrl`|String|URL to the current page of managed content space channels.|62.0|
|`nextPageUrl`|String|URL to the next page of Mmanaged content space channels.|62.0|
|`previousPageUrl`|String|URL to the previous page of managed content space channels.|62.0|
|`spaceChannels`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​ManagedContent​SpaceChannel​Representation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-space-channel.md)>|List of managed content space channels.|62.0|
|`totalSpaceChannels`|Integer|Total count of managed content space channels returned for the request.|62.0|

**See Also**  


-   [patchManagedContentSpaceChannels(contentSpaceId, spaceChannels)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-managedcontentspaces-static-methods.md#patchmanagedcontentspacechannelscontentspaceid-spacechannels)
-   [getManagedContentSpaceChannels(contentSpaceId, pageParam, pageSize)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-managedcontentspaces-static-methods.md#getmanagedcontentspacechannelscontentspaceid-pageparam-pagesize)

