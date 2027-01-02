---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8339a1c5e4ce85a61367a38a286ed574fed295c17872ef2abd8653b9d6ed9f48
title: Get a Repository Folder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/connectapi/examples/connectapi-examples-get-repository-folder.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-get-repository-folder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d8172271b8f759415d6e898ecb3ced2afc745e360139f52c5124ae8cab5af399
products:
  - Salesforce Platform
---

# Get a Repository Folder

Call a method to get a repository folder.

Call [`getRepositoryFolder(repositoryId, repositoryFolderId)`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ContentHub_static_methods.htm#apex_ConnectAPI_ContentHub_getRepositoryFolder_3) to get a repository folder.



```apex
final String gDriveRepositoryId = '0XCxx00000000ODGAY', gDriveFolderId = 'folder:0B0lTys1KmM3sSVJ2bjIzTGFqSWs';
final ConnectApi.RepositoryFolderDetail folder = ConnectApi.ContentHub.getRepositoryFolder(gDriveRepositoryId, gDriveFolderId);
System.debug(String.format('Folder - name: \'\'{0}\'\', description: \'\'{1}\'\', external URL: \'\'{2}\'\', folder items URL: \'\'{3}\'\'',
   new String[]{ folder.name, folder.description, folder.externalFolderUrl, folder.folderItemsUrl}));
```
