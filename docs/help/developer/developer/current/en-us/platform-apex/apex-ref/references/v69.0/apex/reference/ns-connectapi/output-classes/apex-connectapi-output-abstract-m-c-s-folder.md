---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9f86fbbf75f4b3b90aa69d88ed2a3cbd6aa9a8e9320d0d303a589c61aae99d0b
title: ConnectApi.AbstractMCSFolderRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-abstract-m-c-s-folder.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-abstract-m-c-s-folder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f0ad05dcb6b0090187065ad642503be365461b543da507d4b31333d0dea15e2b
products:
  - Salesforce Platform
---
# ConnectApi.AbstractMCSFolderRepresentation

Managed content space folder.

This class is abstract.

Superclass of:
- [ConnectApi.ManagedContentSpaceFolder](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-space-folder.md)
- [ConnectApi.ManagedContentSpaceFolderDetail](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-space-folder-detail.md)



|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`folderType`|[`ConnectApi.ConnectManagedContentSpaceFolderType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiconnectmanagedcontentspacefoldertype)|Type of folder. Values are: <ul><li>`SharedWithSpace`</li><li>`Standard`</li><li>`System`</li></ul>|69.0|
|`id`|String|ID of the managed content space folder.|69.0|
|`name`|String|Name of the managed content space folder.|69.0|
|`parentFolderId`|String|ID of the parent folder of the managed content space folder.|69.0|

