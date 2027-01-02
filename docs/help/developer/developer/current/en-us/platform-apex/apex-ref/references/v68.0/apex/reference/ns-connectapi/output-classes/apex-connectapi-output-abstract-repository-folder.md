---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 245b8e45ea12144ce20669096dc30718a2834093ed9f0281567aa4e15fb60831
title: ConnectApi.AbstractRepositoryFolder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-abstract-repository-folder.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-abstract-repository-folder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d66e4b813440b3bbcaaa9e55d89a3bea9215a3fd2fca4656b7bc1394f8687e9
products:
  - Salesforce Platform
---

# ConnectApi.AbstractRepositoryFolder

A repository folder.

This class is abstract.

Subclass of [ConnectApi.AbstractRepositoryItem](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-abstract-repository-item.md).

Superclass of:

-   [ConnectApi.RepositoryFolderDetail](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-repository-folder-detail.md)
-   [ConnectApi.RepositoryFolderSummary](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-repository-folder-summary.md)

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`externalFolderUrl`|String|URL of this folder in the external system.|39.0|
|`folderItemsUrl`|String|URL that lists the files and folders in this folder.|39.0|
|`path`|String|Absolute path of the folder in the external system.|39.0|

