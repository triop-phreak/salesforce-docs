---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d27e2d99940915f642ce9300b8fe8934523e65cc9c087abf16e653ee7e762fa0
title: Retrieve
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_dataExtensionRetrieve.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_dataExtensionRetrieve.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb330ed090d785e29fc9d279b65ffe38ca34a1e9a73c5b2d8381496d06689c93
products:
  - Marketing Cloud Engagement
---
# Retrieve

## Overview

Retrieves an array of data extension objects based on the specified criteria

### Syntax

Retrieve(1, 2)

### Function Properties



| Ordinal | Type    |              | Description                                                                  |
| ------- | ------- | ------------ | ---------------------------------------------------------------------------- |
| **1**   | string  | **Required** | Critieria used to search for data extension                                  |
| **2**   | boolean | **Required** | Directs retrieve to search all accounts accessible to the authenticated user |

Limit your data extension external keys to 36 characters to help ensure all further processes function correctly.

## Examples

This sample code retrieves data extensions based on the specified filter criteria:

```
var results = DataExtension.Retrieve({Property:"CustomerKey",SimpleOperator:"equals",Value:"myDEKey"});
```
