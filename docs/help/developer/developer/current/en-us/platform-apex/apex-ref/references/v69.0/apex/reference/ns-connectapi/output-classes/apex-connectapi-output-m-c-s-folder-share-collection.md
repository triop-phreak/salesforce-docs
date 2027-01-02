---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f3ee9d3fb74f178c8979605076879d11dede4995bca00468ba4000fd09531d04
title: ConnectApi.MCSFolderShareCollection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-m-c-s-folder-share-collection.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-m-c-s-folder-share-collection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4040406155041958d628f578ef5f90403b1e1b787069e16d749c6837b00ae023
products:
  - Salesforce Platform
---

# ConnectApi.MCSFolderShareCollection

Collection of targets that a managed content space folder is shared with.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`folderId`|String|ID of the managed content space folder.|63.0|
|`shares`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​MCSFolder​Share`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-m-c-s-folder-share.md)>|List of targets that a managed content space folder is shared with.|63.0|

**See Also**  


-   [patchMCSFolderShares(folderId, mcsFolderShareCollectionUpdateInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-managedcontent-static-methods.md#patchmcsfoldersharesfolderid-mcsfoldersharecollectionupdateinput)
-   [getMCSFolderShares(folderId)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-managedcontent-static-methods.md#getmcsfoldersharesfolderid)

