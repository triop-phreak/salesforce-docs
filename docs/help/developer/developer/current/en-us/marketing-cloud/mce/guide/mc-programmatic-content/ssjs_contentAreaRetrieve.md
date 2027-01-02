---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4e268c21b1135d8e6394e4840da3d8635f1ce222fd6a3097b8e36db450d2d3d3
title: Retrieve
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_contentAreaRetrieve.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_contentAreaRetrieve.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9126ebaf18c876ef22439e08549bb7d9c32a62f2edb5447373cf4c0764dea652
products:
  - Marketing Cloud Engagement
---
# Retrieve

## Overview

Retrieves an array of content areas based on the specified criteria

### Syntax

Retrieve(1)

### Function Properties



| Ordinal | Type   |              | Description                          |
| ------- | ------ | ------------ | ------------------------------------ |
| **1**   | string | **Required** | Critieria used to search for content |

## Example

This sample code retrieves an array of content areas based on the specified criteria:

```
var results = ContentAreaObj.Retrieve({Property:"CustomerKey",SimpleOperator:"equals",Value:"myCA"});
```
