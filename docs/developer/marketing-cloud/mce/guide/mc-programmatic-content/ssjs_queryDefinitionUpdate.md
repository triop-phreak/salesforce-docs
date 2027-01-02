---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ac0d9e0f88a0f16bee35457ab686bd4d67805e87ab9c57f0fd0da01c2e576fe8
title: Update
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_queryDefinitionUpdate.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_queryDefinitionUpdate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e2480f24e7362d2acfeab51a2586331d3233588885edfb43790a96da86f34b9d
products:
  - Marketing Cloud Engagement
---
# Update

## Overview

Updates a query definition and returns a status of OK or an error message

### Syntax

Update(1)

### Function Properties



| Ordinal | Type   |              | Description                               |
| ------- | ------ | ------------ | ----------------------------------------- |
| **1**   | object | **Required** | Attributes for query definition to change |

## Example

This sample code updates the name and query of the query definition:

```
var qd = QueryDefinition.Init("myQueryDef");

var status = qd.Update({
    Name : "Updated Query Definition Name",
    QueryText : "SELECT SubKey, Email, Name FROM [Example Target DE] where FavoriteItemID=12"
});
```
