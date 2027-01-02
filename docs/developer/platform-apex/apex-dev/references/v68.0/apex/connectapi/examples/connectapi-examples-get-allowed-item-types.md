---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f945abd733db653c2f69490a734808b4ab1734286cac7f70b92441c8a6015503
title: Get Allowed Item Types
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/connectapi/examples/connectapi-examples-get-allowed-item-types.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-get-allowed-item-types.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 53aaf67c015928f2d428c9260ca33e8b9e07c0041ca6e10d7584368ca1b52553
products:
  - Salesforce Platform
---

# Get Allowed Item Types

Call a method to get allowed item types.

Call [`getAllowedItemTypes(repositoryId, repositoryFolderId, filter)`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ContentHub_static_methods.htm#apex_ConnectAPI_ContentHub_getAllowedItemTypes_2) with a `filter` of `FilesOnly` to get the first `ConnectApi.ContentHubItemTypeSummary.id` of a file. The context user can create allowed files in a repository folder in the external system.



```apex
final ConnectApi.ContentHubAllowedItemTypeCollection allowedItemTypesColl = ConnectApi.ContentHub.getAllowedItemTypes(repositoryId, repositoryFolderId, ConnectApi.ContentHubItemType.FilesOnly);
final List<ConnectApi.ContentHubItemTypeSummary> allowedItemTypes = allowedItemTypesColl.allowedItemTypes;
string allowedFileItemTypeId = null;
if(allowedItemTypes.size() > 0){
   ConnectApi.ContentHubItemTypeSummary allowedItemTypeSummary = allowedItemTypes.get(0);
   allowedFileItemTypeId = allowedItemTypeSummary.id;
}
```
