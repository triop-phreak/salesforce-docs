---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d09da1bc47458db598b65ccd1b0901deab06f5e76e167e96ed2d6f71b943f5a5
title: Update
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_folderUpdate.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_folderUpdate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8fbba590a0d70afb5bec36457ae815d412c3b9c448417cca04ddf80582b5b64b
products:
  - Marketing Cloud Engagement
---
# Update

## Overview

Updates the folder and returns a status

### Syntax

(1)

### Function Properties



| Ordinal | Type   |              | Description                           |
| ------- | ------ | ------------ | ------------------------------------- |
| **1**   | string | **Required** | Attributes regarding folder to change |

## Example

This sample code updates the Name attribute of the folder to the specified value:

```
var myFolder = Folder.Init("myFolder");
var status = myFolder.Update({ "Name" : "Updated Folder Name" });
```
