---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: bbe7030490b18f60f22526c90352d0328d077b43b15ffe6b8e48f45c07d2bdaf
title: ConnectApi.AbstractRepositoryFolder
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_abstract_repository_folder.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_abstract_repository_folder.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 52989375a68e397e182dfe5bea176c10804dbd7dbf219b9c6a96d6b42bfc36b2
description: A repository folder.
---
# ConnectApi.AbstractRepositoryFolder

A repository folder.

This class is abstract.

Subclass of [ConnectApi.AbstractRepositoryItem](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_abstract_repository_item.htm "A repository item.").

Superclass of:

- [ConnectApi.RepositoryFolderDetail](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_repository_folder_detail.htm "A detailed description of a repository folder.")
- [ConnectApi.RepositoryFolderSummary](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_repository_folder_summary.htm "A summary of a repository folder.")

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| externalFolderUrl | String | URL of this folder in the external system. | 39.0 |
| folderItemsUrl | String | URL that lists the files and folders in this folder. | 39.0 |
| path | String | Absolute path of the folder in the external system. | 39.0 |