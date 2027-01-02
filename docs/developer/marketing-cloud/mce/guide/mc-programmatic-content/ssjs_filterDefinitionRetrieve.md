---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e25a3f614b8c613a4ce79708ef70b1e76b4f2d93bdeb286465c76aade355b9ec
title: Retrieve
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_filterDefinitionRetrieve.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_filterDefinitionRetrieve.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b756b896cd513b78955c74e4307778281924048ea035b33c6ac9fcd6b47d8fbf
products:
  - Marketing Cloud Engagement
---
# Retrieve

## Overview

Retrieves an array of filter definitions based on the specified criteria

### Syntax

Retrieve(1)

### Function Properties



| Ordinal | Type   |              | Description                                        |
| ------- | ------ | ------------ | -------------------------------------------------- |
| **1**   | string | **Required** | Criteria on which to search for filter definitions |

## Example

This sample code retrieves an array of filter definitions based on the specified criteria:

```
var results = FilterDefinition.Retrieve({Property:"CustomerKey",SimpleOperator:"equals",Value:"myFilterDef"});
```
