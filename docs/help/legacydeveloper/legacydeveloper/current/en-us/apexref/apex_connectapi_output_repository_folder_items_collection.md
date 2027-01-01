---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 107a10cf570c660818f68c1eb92ecd801f6da57d04c330a2c99e0211a44905d1
title: ConnectApi.RepositoryFolderItemsCollection
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_repository_folder_items_collection.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_repository_folder_items_collection.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4d8b66ff7d7a6afcb882968c2dc8c6ef544ffebbf8648fe509a5715c38d6d40e
description: A collection of repository folder items.
---
# ConnectApi.RepositoryFolderItemsCollection

A collection of repository folder items.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| currentPageUrl | String | URL to the current page of items. | 39.0 |
| items | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​Repository​FolderItem](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_repository_folder_item.htm#apex_connectapi_output_repository_folder_item "A folder item.")\> | Collection of items in a repository folder. | 39.0 |
| nextPageUrl | String | URL to the next page of items, or null if there isn’t a next page. | 39.0 |
| previousPageUrl | String | URL to the previous page of items, or null if there isn’t a previous page. | 39.0 |