---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 769ecf0378db57288d7c537ebce5c609c896f0311460e94594593e121ffa7cdf
title: ConnectApi.ManagedContentSpaceFolderDetail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-managed-content-space-folder-detail.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-space-folder-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8150d820a56ac6531594b73823a510fe32262883da6837b94addc04bdb4688f2
products:
  - Salesforce Platform
---
# ConnectApi.ManagedContentSpaceFolderDetail

Managed content space folder detail.

Subclass of [ConnectApi.AbstractMCSFolderRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-abstract-m-c-s-folder.md).

| Property Name      | Type                                                                                                    | Description                                                                                                            | Available Version |
| ------------------ | ------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ----------------- |
| `createdBy`        | String                                                                                                  | ID of the user who created the managed content folder.                                                                 | 69.0              |
| `createdDate`      | Datetime                                                                                                | Date when the managed content folder was created.                                                                      | 69.0              |
| `folderHierarchy`  | List\<[`ConnectApi.ManagedContentSpaceFolder`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-space-folder.md)> | List of parent folders in the hierarchy, starting from the root up to the direct parent of the managed content folder. | 69.0              |
| `isShared`         | Boolean                                                                                                 | Specifies whether the folder is shared with another workspace (`true`) or not (`false`).                               | 69.0              |
| `lastModifiedBy`   | String                                                                                                  | ID of the user who most recently modified the managed content folder.                                                  | 69.0              |
| `lastModifiedDate` | Datetime                                                                                                | Date when the managed content folder was most recently modified.                                                       | 69.0              |

**See Also**

- [patchManagedContentSpaceFolder(folderId, managedContentSpaceFolderInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-managedcontent-static-methods.md#patchmanagedcontentspacefolderfolderid-managedcontentspacefolderinput)
- [postManagedContentSpaceFolder(managedContentSpaceFolderInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-managedcontent-static-methods.md#postmanagedcontentspacefoldermanagedcontentspacefolderinput)
