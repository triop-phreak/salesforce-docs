---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e8c49c67cb5e578dafbe7a053b4c95c7bc36a951f95ef69f3a816b8117bc32e7
title: Record Rollup Definitions (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/rollup-definitions/business-apis/resources/connect-resources-rollup-definitions.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-rollup-definitions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2c9760081ab914d37863874280aa1265897def3b78a926aa9a60d8d5e9f36019
products:
  - Industry Solutions
---

# Record Rollup Definitions (POST)

Get rollup results for a specific record aggregation definition. Sort the data by name and arrange it in ascending or descending order.

## Resource



```nolang
/connect/record-aggregation/{recordAggregationDefinitionId}/record-rollup-results
```

The {recordAggregationDefinitionId} parameter is the ID of the record aggregation definition.

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/record-aggregation/16y0000001/record-rollup-results?anchorRecordId=10s0000001
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

61.0

## HTTP Methods

POST

## Query Parameters for POST

| Parameter Name   | Type   | Description                                                     | Required or Optional | Available Version |
| ---------------- | ------ | --------------------------------------------------------------- | -------------------- | ----------------- |
| `anchorRecordId` | String | ID of the record to which the aggregated records are rolled up. | Required             | 61.0              |

## Request Body for POST

### JSON Example



```nolang
{
  "sortBy": "Name",
  "isSortOrderAscending": true
}
```

### Properties

| Name                    | Type    | Description                                                                                           | Required or Optional | Available Version |
| ----------------------- | ------- | ----------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `isSortOrder​Ascending` | Boolean | Indicates whether the sort order is ascending (`true`) or not (`false`). The default value is `true`. | Optional             | 61.0              |
| `sortBy`                | String  | Criteria to sort the record aggregation results. The default value is `CreatedDate`.                  | Optional             | 61.0              |

## Response Body for POST

[Record Rollup Results](https://developer.salesforce.com/docs/industries/industries-common-dev/responses/connect-responses-record-rollup-result-output.md)
