---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1a17ef307e12c05a052a648cff24d20cb6ce2831182a1c15309460ba048095b4
title: Actionable List Definitions Records Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-actionable-list-definitions-records-input.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-actionable-list-definitions-records-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c0718a97538b399bec1cbb6a07eab950ce45ab270619763d496416735de919eb
products:
  - Financial Services
---

# Actionable List Definitions Records Input

The request payload used to get records associated with an actionable list definition.

## JSON Example


```nolang
{
  "pageLimit": 200,
  "offset": 0,
  "orderBy": "Name",
  "sortOrder": "ASC",
  "filterLogic": "1 AND 2 AND 3",
  "queryId": "MTAuMjIuMTQ4LjE4MTo3NDg0%2Fe1025a17-0ff7-bcb9-204c",
  "filters": [
    {
      "columnName": "Name",
      "operator": "equals",
      "values": ["Sam"]
    },
    {
      "columnName": "City__c",
      "operator": "in",
      "values": ["San Francisco", "San Jose", "Santa Clara"]
    },
    {
      "columnName": "Value",
      "operator": "equals",
      "values": ["1000"]
    }
  ]
}

```

## Properties

|Property Name|Type|Description|Required|
|-------------|----|-----------|--------|
|`pageLimit`|Integer|Maximum number of records to return.|Optional|
|`offset`|Integer|Number of records to skip before returning the results.|Optional|
|`filterLogic`|String|Logical expression that combines filter criteria to apply for retrieving the records.|Optional|
|`filters`|Filter Input[]|List of filter criteria. See [Filter Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-actionable-list-filter-input.md).|Optional|
|`orderBy`|String|Name of the column to sort the records by.|Optional|
|`sortOrder`|String|Direction to sort the results, such as ascending or descending.|Optional|
|`queryId`|String|A unique identifier that’s used to retrieve the remaining records from a long-running query. If the initial request doesn't return the complete dataset, the response includes a new query ID. Pass this latest query ID in your subsequent request to fetch the next batch of results.|Optional|

