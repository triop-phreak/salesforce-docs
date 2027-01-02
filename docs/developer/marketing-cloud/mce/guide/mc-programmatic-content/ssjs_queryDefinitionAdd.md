---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b04b9812dea8f7a3ad310a1ec148458aa9eaabcd76eddab35e86616c04b7493a
title: Add
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_queryDefinitionAdd.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_queryDefinitionAdd.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 00ea9c5c731e6ee9747f22562f2553d13042d8ea3dfea5ab2ac46850addac494
products:
  - Marketing Cloud Engagement
---
# Add

## Overview

Adds a new query defintion to your account

### Syntax

Add(1)

### Function Properties



| Ordinal | Type   |              | Description                                              |
| ------- | ------ | ------------ | -------------------------------------------------------- |
| **1**   | object | **Required** | JSON object representing new query definition properties |

## Examples

This sample code adds a query definition to your account:

```
var queryDef = {
    Name : "Example Query Definition",
    CustomerKey : "myQueryDef",
    TargetUpdateType : "Overwrite",
    TargetType : "DE",
    Target : {
        Name : "Example Target DE",
        CustomerKey : "example_target_de"
    },
    QueryText : "SELECT SubKey, Email, Name FROM [Example Target DE] where FavoriteItemID=77"
};

var status = QueryDefinition.Add(queryDef);
```

This sample code adds a query definition and places it inside a specific folder:

```
var queryDef = {
    Name : "Example Query Definition",
    CustomerKey : "myQueryDef",
    CategoryID : 123456,
    TargetUpdateType : "Overwrite",
    TargetType : "DE",
    Target : {
        Name : "Example Target DE",
        CustomerKey : "example_target_de"
    },
    QueryText : "SELECT SubKey, Email, Name FROM [Example Target DE] where FavoriteItemID=77"
};

var status = QueryDefinition.Add(queryDef);
```
