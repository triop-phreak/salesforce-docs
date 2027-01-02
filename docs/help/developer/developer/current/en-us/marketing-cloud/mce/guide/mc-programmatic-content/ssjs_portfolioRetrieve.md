---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b5697f24631e9a9c1993a87d234a5512122b1207a39c11301035959a6ad3eac3
title: Retrieve
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_portfolioRetrieve.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_portfolioRetrieve.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2790dbac5895741138c990b74910b32e7cafe84defb5bede8eaf670c36ed28a3
products:
  - Marketing Cloud Engagement
---
# Retrieve

## Overview

Returns an array of Portfolio objects based on the specified criteria

### Syntax

Retrieve(1)

### Function Properties



| Ordinal | Type   |              | Description                                  |
| ------- | ------ | ------------ | -------------------------------------------- |
| **1**   | string | **Required** | Criteria used to search for Portfolio object |

## Example

This sample code retrieves an array of portfolio object information based on the specified criteria:

```
var results = Portfolio.Retrieve({ Property : "CustomerKey", SimpleOperator : "equals", Value : "PortfolioObjectKey" })
```
