---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e1390f1dd95dd0736ed04e70580e016e216b442333ae98398085b5d3ed549aa7
title: Get a Repository File Without Permissions Information
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/connectapi/examples/connectapi-examples-get-repository-file-without-perms.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-get-repository-file-without-perms.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 39419b2224e3cb0668c7d246c27ee2752593872f887b9dc637ec39011ef922c5
products:
  - Salesforce Platform
---

# Get a Repository File Without Permissions Information

Call a method to get a repository file without permission information.

Call [`getRepositoryFile(repositoryId, repositoryFileId)`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ContentHub_static_methods.htm#apex_ConnectAPI_ContentHub_getRepositoryFile_3) to get a repository file without permissions information.



```apex
final String gDriveRepositoryId = '0XCxx00000000ODGAY', gDriveFileId = 'file:0B0lTys1KmM3sTmxKNjVJbWZja00';
final ConnectApi.RepositoryFileDetail file = ConnectApi.ContentHub.getRepositoryFile(gDriveRepositoryId, gDriveFileId);
System.debug(String.format('File - name: \'\'{0}\'\', size: {1}, external URL: \'\'{2}\'\', download URL: \'\'{3}\'\'',
   new String[]{ file.name, String.valueOf(file.contentSize), file.externalDocumentUrl, file.downloadUrl}));
```
