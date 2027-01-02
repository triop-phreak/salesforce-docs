---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f8d94a5f33e39668790338e1f4e7da5cfab5de33d2abce2d67e5ca67f8a7f165
title: Folder Child Operations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/api_analytics/guides/reference/folders/analytics-api-folders-children.md
canonical_url: https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/analytics-api-folders-children.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 681bf0c7d53a7bed7d2dd91d2e313da058bd1c25361f88e86c5330d08a753dca
products:
  - CRM Analytics
---

# Folder Child Operations

Gets information about the child folders of the specified folder.

The following user permissions are needed to access this resource.

GET:

-   View access to the root folder in the tree

## Syntax

**URI:** `/services/data/v43.0/folders/<folderid>/children`

**Formats:** JSON

**HTTP methods**

|Method|Description|
|------|-----------|
|`GET`|Gets information about the child folders of the specified folder.|

**Parameters**

|Parameter|Type|Available Version|Description|
|---------|----|-----------------|-----------|
|`folderId`|String|42.0|Return data for this unique folder ID.|
|`page`|Integer|43.0|Integer that indicates which page of results to return. Default is 1.|
|`pageSize`|Integer|43.0|Integer that indicates how many results each page returns. Default is 10.|

## GET

Gets information about the child folders of the specified folder.

`/services/data/v43.0/folders/<folderid>/children`

**Output Payload**

FolderCollectionRepresentation

**Sample Output Response**

```nolang
{
  "folders" : [ {
    "childrenUrl" : "/services/data/v43.0/folders/00lR0000000Mf56IAC/children",
    "id" : "00lR0000000Mf56IAC",
    "label" : "BW33",
    "name" : "BW33",
    "parentId" : "00lR0000000E84WIAS",
    "type" : "report",
    "url" : "/services/data/v43.0/folders/00lR0000000Mf56IAC"
  } ],
  "totalSize" : 1,
  "url" : "/services/data/v43.0/folders/00lR0000000E84WIAS/children?page=1&pageSize=10"
}
```

