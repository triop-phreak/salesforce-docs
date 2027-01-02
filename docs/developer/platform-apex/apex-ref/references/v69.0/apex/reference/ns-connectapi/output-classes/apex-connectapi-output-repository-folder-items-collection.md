---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9190ff0c546fb7729e35c8dfa316b31da6d5b8d78b4a159ebfd0a985fb55a880
title: ConnectApi.RepositoryFolderItemsCollection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-repository-folder-items-collection.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-repository-folder-items-collection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 47ba7a2202b418f8884742f9ecdbe80a3cb4159e84dfb731418c126e1697dda8
products:
  - Salesforce Platform
---

# ConnectApi.RepositoryFolderItemsCollection

A collection of repository folder items.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`currentPageUrl`|String|URL to the current page of items.|39.0|
|`items`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​Repository​FolderItem`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-repository-folder-item.md#connectapirepositoryfolderitem)>|Collection of items in a repository folder.|39.0|
|`nextPageUrl`|String|URL to the next page of items, or `null` if there isn’t a next page.|39.0|
|`previousPageUrl`|String|URL to the previous page of items, or `null` if there isn’t a previous page.|39.0|

