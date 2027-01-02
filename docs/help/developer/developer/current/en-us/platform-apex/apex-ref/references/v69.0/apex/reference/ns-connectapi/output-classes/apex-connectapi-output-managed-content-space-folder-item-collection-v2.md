---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5ce43ff9d208a02c09a2b59265b5f5734bdd358d9bce9ad90626244c7e710061
title: ConnectApi.ManagedContentSpaceFolderItemCollectionV2
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-managed-content-space-folder-item-collection-v2.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-space-folder-item-collection-v2.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9b0f6b772f06afb2a2231a7bad1ddc5c582ee9bae4f75f51b6e81a2e798c5530
products:
  - Salesforce Platform
---
# ConnectApi.ManagedContentSpaceFolderItemCollectionV2

Folder item collection for a managed content space.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`folderId`|String|ID of the folder.|69.0|
|`folderItems`|List\<[`ConnectApi.ManagedContentSpaceFolderItemV2`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-space-folder-item-v2.md)>|List of folder items.|69.0|
|`parentFolderId`|String|ID of the parent folder.|69.0|

**See Also**

- [getManagedContentSpaceFolderItemsV2(folderId, pageParam, pageSize, queryTerm, includePublishedOnly, itemType, contentTypes, contentTypeFilter, includeSharedWithSpaceFolder)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-managedcontent-static-methods.md#getmanagedcontentspacefolderitemsv2folderid-pageparam-pagesize-queryterm-includepublishedonly-itemtype-contenttypes-contenttypefilter-includesharedwithspacefolder)
