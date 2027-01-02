---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 09279da695b5440aa055336c6bdad58c3cfc4d8a9c1dfc5bffc61bfdfe36e861
title: Add
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_listAdd.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_listAdd.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9af1fde2bbc6ab964db5ad21b0fe38508d7d593d4133b2cdc483c20901320ade
products:
  - Marketing Cloud Engagement
---
# Add

## Overview

Adds a new list to your account and returns the initialized list object

### Syntax

Add(1)

### Function Properties



| Ordinal | Type   |              | Description      |
| ------- | ------ | ------------ | ---------------- |
| **1**   | string | **Required** | Name of new list |

## Example

This sample code adds a list to your account.

```
var myNewList = List.Add({CustomerKey:"libList",Name:"testLib",Description:"desc"});
```
