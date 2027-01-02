---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 38743d369ee550e3e4df4f6e45adf6f87c96ea48b3766ac9299d27ae4bce6b99
title: Retrieve
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_sendClassificationRetrieve.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_sendClassificationRetrieve.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 50691c7184f3024c39e5521989d1fe9e9df8131a285356d964b0cd7b7949bd2c
products:
  - Marketing Cloud Engagement
---
# Retrieve

## Overview

Retrieves an array of send classifications based on the specified criteria

### Syntax

Retrieve(1)

### Function Properties



| Ordinal | Type   |              | Description                                     |
| ------- | ------ | ------------ | ----------------------------------------------- |
| **1**   | string | **Required** | Criteria used to search for send classification |

## Example

This sample code retrieves an array of available send classifications based on the specified criteria:

```
var results = SendClassification.Retrieve({Property:"CustomerKey",SimpleOperator:"equals",Value:"mySendClassification"});
```
