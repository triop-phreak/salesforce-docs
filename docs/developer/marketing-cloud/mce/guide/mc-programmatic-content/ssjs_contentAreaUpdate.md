---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 127d6a8baca5fc2561f7362926d49ea881ec9943b430cdf4743c6b5d694c94b5
title: Update
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_contentAreaUpdate.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_contentAreaUpdate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 816181bd0302dcbe9cd81ce1a850a1ab1f8d917f080976c980ffa53524f4dd1e
products:
  - Marketing Cloud Engagement
---
# Update

## Overview

Updates the content area and returns a status

### Syntax

Update(1)

### Function Properties



| Ordinal | Type   |              | Description                          |
| ------- | ------ | ------------ | ------------------------------------ |
| **1**   | string | **Required** | Attributes of content area to change |

## Example

This sample code updates the Name attribute of the content area to the specified value:

```
var obj = ContentAreaObj.Init('testca');
var status = obj.Update({"Name" : "Name Updated By SSJS" });
```
