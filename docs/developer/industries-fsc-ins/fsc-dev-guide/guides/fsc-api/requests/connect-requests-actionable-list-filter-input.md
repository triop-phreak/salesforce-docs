---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a9d724ecbdd64dc1f34be7b884e76fefa03d9e38027b735324e32d0117febf96
title: Filter Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-actionable-list-filter-input.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-actionable-list-filter-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0e7df714b5d99b397590110eb4517c3bc97bfacca8daaa343980a96b3ae64451
products:
  - Financial Services
---

# Filter Input

A filter condition used to retrieve actionable list definition records or to create or update an actionable list.

## JSON Example


```nolang
{
  "columnName": "City__c",
  "operator": "in",
  "values": ["San Francisco", "San Jose", "Santa Clara"]
}

```

## Properties

|Property Name|Type|Description|Required|
|-------------|----|-----------|--------|
|`columnName`|String|API name of the column by which you want to filter the records.|Required|
|`operator`|String|Filter operator that’s used to evaluate the column name against the value. Provide multiple values for operators such as `in`, `notIn`, `between`, and `notBetween`.|Required|
|`values`|String[]|Filter values that the column must match to get the records for. Provide multiple values for operators such as `in`, `notIn`, `between`, and `notBetween`.|Optional|

