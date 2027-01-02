---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 867cb2178831ecd96222efa69e9e40cf0f7e1fd1b0313843d5df8bdf48f74e82
title: Add
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_folderAdd.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_folderAdd.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cf19b4de7e3d763a5edebd3a709532fbfb2ecbbac88c32976529a8523cdfba8c
products:
  - Marketing Cloud Engagement
---
# Add

## Overview

Adds a new folder to your account as a child to a previously existing folder and returns the status

### Syntax

Add(1)

### Function Properties



| Ordinal | Type   |              | Description                                    |
| ------- | ------ | ------------ | ---------------------------------------------- |
| **1**   | object | **Required** | JSON object representing new folder properties |

## Example

This sample code adds a folder to your account:

```
var newFolder = {
    "Name" : "Test Add Folder",
    "CustomerKey" : "test_folder_key",
    "Description" : "Test added",
    "ContentType" : "email",
    "IsActive" : "true",
    "IsEditable" : "true",
    "AllowChildren" : "false",
    "ParentFolderID" : 123456
};
var status = Folder.Add(newFolder);
```
