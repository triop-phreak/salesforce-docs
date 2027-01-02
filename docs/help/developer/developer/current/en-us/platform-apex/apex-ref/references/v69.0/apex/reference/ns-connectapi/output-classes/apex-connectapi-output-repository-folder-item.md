---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a52106f3a8461490f51a49f2ffefed4ccaa4a8cda9177a93f6c331ed46fbe23e
title: ConnectApi.RepositoryFolderItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-repository-folder-item.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-repository-folder-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e43e89899bfc9e58a2381a23f41cf31f14b733160ed9bb85876f2e05a8b93e59
products:
  - Salesforce Platform
---

# ConnectApi.RepositoryFolderItem

A folder item.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`file`|[`ConnectApi.​Repository​FileSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-repository-file-summary.md#connectapirepositoryfilesummary)|If the folder item is a file, the file summary. If the folder item is a folder, `null`.|39.0|
|`folder`|[`ConnectApi.​Repository​FolderSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-repository-folder-summary.md#connectapirepositoryfoldersummary)|If the folder item is a folder, the folder summary. If the folder item is a file, `null`.|39.0|
|`type`|[`ConnectApi.​FolderItemType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifolderitemtype)|Type of item in a folder. Values are:<ul><li>`file`</li><li>`folder`</li></ul>|39.0|

**See Also**  


-   [ConnectApi.RepositoryFolderItemsCollection](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-repository-folder-items-collection.md)

