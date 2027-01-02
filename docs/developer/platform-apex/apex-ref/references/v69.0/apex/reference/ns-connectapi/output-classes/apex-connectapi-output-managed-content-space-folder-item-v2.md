---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4801d9d42b410ad4ac91d2737bc7fb22df8f7ee2390fb014095eb7cd899bb485
title: ConnectApi.ManagedContentSpaceFolderItemV2
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-managed-content-space-folder-item-v2.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-space-folder-item-v2.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b52d8de1ac79adf185a56a68933077756ee4b4987886ba8adce2751868dc2115
products:
  - Salesforce Platform
---
# ConnectApi.ManagedContentSpaceFolderItemV2

Folder item in a managed content space folder.

| Property Name              | Type                                                                                                                                         | Description                                                                  | Available Version |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | ----------------- |
| `contentSummary`           | [`ConnectApi.ManagedContentSpaceFolderItemContentSummaryV2`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-space-folder-item-content-summary-v2.md) | Content-specific details. Returned only when `isFolder` is `false`.          | 69.0              |
| `createdBy`                | String                                                                                                                                       | ID of the user that created the item.                                        | 69.0              |
| `createdDate`              | Datetime                                                                                                                                     | Date when the item was created.                                              | 69.0              |
| `folderSummary`            | [`ConnectApi.ManagedContentSpaceFolderItemFolderSummaryV2`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-space-folder-item-folder-summary-v2.md)   | Folder-specific details. Returned only when ``isFolder` is `true`.           | 69.0              |
| `isFolder`                 | Boolean                                                                                                                                      | Specifies whether the folder item is a folder (`true`) or not (`false`).     | 69.0              |
| `lastModifiedBy`           | String                                                                                                                                       | ID of the user that most recently modified the item.                         | 69.0              |
| `lastModifiedByName`       | String                                                                                                                                       | Display name of the user that most recently modified the item.               | 69.0              |
| `lastModifiedDate`         | Datetime                                                                                                                                     | Date when the item was most recently modified.                               | 69.0              |
| `managedContentOrFolderId` | String                                                                                                                                       | ID of the folder item.                                                       | 69.0              |
| `title`                    | String                                                                                                                                       | Title of the ManagedContentVariant or name of the ManagedContentSpaceFolder. | 69.0              |

**See Also**

- [ConnectApi.ManagedContentSpaceFolderItemCollectionV2](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-managed-content-space-folder-item-collection-v2.md)
