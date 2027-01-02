---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 72f6537b70be54ce67f6feed29218298f1b2b709172ee4b0c9143fd86b639813
title: Remove
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_queryDefinitionRemove.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_queryDefinitionRemove.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3b1acc96a88a790d95dd19a8bed5d60ae20a5ee2eb8be880573c51a2a008027c
products:
  - Marketing Cloud Engagement
---
# Remove

## Overview

Removes a query definition from your account

### Syntax

Remove()

## Example

This sample code deletes the query definition with the external key "myQueryDef":

```
var qd = QueryDefinition.Init("myQueryDef");
var status = qd.Remove();
```
