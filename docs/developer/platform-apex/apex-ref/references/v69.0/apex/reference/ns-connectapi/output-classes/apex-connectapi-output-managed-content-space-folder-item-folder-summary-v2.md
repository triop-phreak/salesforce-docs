---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: be521a71605cfdbf0d05abfa0502e135c03676145645ec3ba5e6ab148c18b8ed
title: ConnectApi.ManagedContentSpaceFolderItemFolderSummaryV2
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-managed-content-space-folder-item-folder-summary-v2.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-space-folder-item-folder-summary-v2.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3b8379d7625aa2e0b06aef147f7b709af4b844ecb14257402ee3cf792adfdf67
products:
  - Salesforce Platform
---
# ConnectApi.ManagedContentSpaceFolderItemFolderSummaryV2

Folder-specific details of a folder item in a managed content space folder.



| Property Name     | Type                                                                                                                       | Description                                                                                         | Available Version |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | ----------------- |
| `folderType`      | [`ConnectApi.ConnectManagedContentSpaceFolderType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiconnectmanagedcontentspacefoldertype) | Type of folder. Values are: <ul><li>`SharedWithSpace`</li><li>`Standard`</li><li>`System`</li></ul> | 69.0              |
| `hasChildFolders` | Boolean                                                                                                                    | Specifies whether the folder has child folders (`true`) or not (`false`).                           | 69.0              |
| `isShared`        | Boolean                                                                                                                    | Specifies whether the folder is shared with another workspace (`true`) or not (`false`).            | 69.0              |

**See Also**

- [ConnectApi.ManagedContentSpaceFolderItemV2](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-managed-content-space-folder-item-v2.md)
