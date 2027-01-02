---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cae3d8a4616ee60d1e00f9b5561009297e2f05a8b826b37dcfc4861177197d0d
title: Remove
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_folderRemove.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_folderRemove.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f2b820523d2d6d9e495f857e81c4e9edda1df3fe40a34bf974bfc9638bd33deb
products:
  - Marketing Cloud Engagement
---
# Remove

## Overview

Removes a previously initialized folder

### Syntax

Remove()

## Example

This sample code deletes the folder with the external key myFolder:

```
var myFolder = Folder.Init("myFolder");
myFolder.Remove();
```
