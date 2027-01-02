---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c850fd653262675c1f9b1290ff97f827ffb6e17b46d5a6d4f6f73dbf577e734e
title: Add
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_filterDefinitionAdd.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_filterDefinitionAdd.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 529623d637d9ba04972cc7bd682503d779d0d6086c7e877134c9c64cc61144b5
products:
  - Marketing Cloud Engagement
---
# Add

## Overview

Adds a new filter definition to your account

### Syntax

Add(1)

### Function Properties



| Ordinal | Type   |              | Description                                               |
| ------- | ------ | ------------ | --------------------------------------------------------- |
| **1**   | object | **Required** | JSON object including properties of new filter definition |

## Example

This example code adds a filter definition to your account.

```
var filterObj = { Property : "LuckyNumber", SimpleOperator : "equals", Value : 77 };

var newFD = {
    Name : "SSJS Filter Definition"
    CustomerKey : "myFilterDef",
    Filter : filterObj,
    DataSource : {
        Type : "SubscriberList",
        CustomerKey : "example_list_key"
    }
};

var status = FilterDefinition.Add(newFD);
```

This example code adds a complex filter definition.

```
var filterObj = {
  LeftOperand: {
    Property: "LuckyNumber",
    SimpleOperator: "equals",
    Value: 77
  },
  LogicalOperator: "AND",
  RightOperand: {
    Property: "UnluckyNumber",
    SimpleOperator: "equals",
    Value: 13
  }
};
var newFD = {
  Name: "SSJS Filter Definition",
  CustomerKey: "myFilterDef",
  Filter: filterObj,
  DataSource: {
    Type: "DataExtension",
    CustomerKey: "example_external_key"
  }
};
try {
  var result = FilterDefinition.Add(newFD);
  Write(Stringify(result));
} catch (e) {
  Write(Stringify(e));
}
```
