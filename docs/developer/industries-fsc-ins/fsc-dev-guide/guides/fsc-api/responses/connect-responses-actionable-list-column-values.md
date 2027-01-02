---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 07a080fc4faa01f669e4ab2b987b6044757cda72d0cb72b2ff7ae19d984250d0
title: Actionable List Column Values
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-actionable-list-column-values.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-actionable-list-column-values.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 52d37789b4bb4a2ad7446713492408b58b28a42e599ab6f4504a04813b54dab1
products:
  - Financial Services
---

# Actionable List Column Values

The response representation of distinct values for a source column on an actionable list definition.

## JSON Example


```nolang
{
  "columnId": "0Yy000000000001AAA",
  "columnApiName": "City__c",
  "label": "City",
  "values": [
    "Austin",
    "Chicago",
    "Dallas",
    "New York",
    "San Francisco",
    "San Jose",
    "Seattle"
  ],
  "totalCount": 7
}

```

## Properties

|Property Name|Type|Description|
|-------------|----|-----------|
|`columnId`|String|ID of the source column record.|
|`columnApiName`|String|API name of the source column field, such as `City__c`.|
|`label`|String|Human-readable label of the source column.|
|`values`|String[]|Distinct values sorted alphabetically in ascending order. The array is empty if no data is found.|
|`totalCount`|Integer|Number of values returned in this response.|

