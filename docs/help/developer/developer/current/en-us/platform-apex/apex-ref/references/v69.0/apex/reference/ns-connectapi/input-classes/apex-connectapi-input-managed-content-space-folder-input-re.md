---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c24f05c98f8c5ecf923fff682d38406a2718d02059551067868877f0e95bdebe
title: ConnectApi.ManagedContentSpaceFolderInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-managed-content-space-folder-input-re.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-managed-content-space-folder-input-re.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 11a45f9bc5ff29fd63b17f26105c5c48643ed8a2b239ad6d291ce13b66b43722
products:
  - Salesforce Platform
---
# ConnectApi.ManagedContentSpaceFolderInput

Managed content folder input.

| Property         | Type   | Description                                                                                       | Required or Optional | Available Version |
| ---------------- | ------ | ------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `name`           | String | Name of the folder                                                                                | Required             | 69.0              |
| `parentFolderId` | String | ID of the parent folder. Valid only when creating a folder; not supported when updating a folder. | Optional             | 69.0              |

**See Also**

- [patchManagedContentSpaceFolder(folderId, managedContentSpaceFolderInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-managedcontent-static-methods.md#patchmanagedcontentspacefolderfolderid-managedcontentspacefolderinput)
- [postManagedContentSpaceFolder(managedContentSpaceFolderInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-managedcontent-static-methods.md#postmanagedcontentspacefoldermanagedcontentspacefolderinput)
