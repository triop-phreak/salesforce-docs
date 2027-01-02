---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9a8e723366d7c12c0c24e8d4c1d88c9253db326d56b740995104655a1761a7db
title: ConnectApi.MCSFolderShareCollectionUpdateInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-m-c-s-folder-share-collection-update.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-m-c-s-folder-share-collection-update.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ba4c91cb208582ffae957d26c15bd1c8034e867893c3e9749152cac4e2e62efa
products:
  - Salesforce Platform
---

# ConnectApi.MCSFolderShareCollectionUpdateInput

Update the targets that a managed content space folder is shared with.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`shareWith`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​MCSFolder​ShareInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-m-c-s-folder-share.md)>|List of target IDs to share the managed content space folder with.<br/>Supported target IDs are the root folder IDs of workspaces. To get the root folder ID for a space, use the [`getManagedContentSpace(contentSpaceId)`](https://developer.salesforce.com/docs/platform/apex-ref/references/classes/apex-connectapi-managedcontent-static-methods.md#getmanagedcontentspacecontentspaceid) method.|Required if `unshareWith` isn’t specified|63.0|
|`unshareWith`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<String>|Comma-separated list of target IDs to unshare the managed content space folder with.|Required if `shareWith` isn’t specified|63.0|

**See Also**  


-   [getMCSFolderShares(folderId)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-managedcontent-static-methods.md#getmcsfoldersharesfolderid)

