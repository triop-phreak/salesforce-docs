---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7a7caa3eede780fef459a3d7440fca28ef3949a1c73d6c4da243294d48f065d3
title: Actionable List Definitions Records
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-actionable-list-definitions-records.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-actionable-list-definitions-records.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 25d53fa84c3752eb9849d12bfe1bbfa34bc43550bc23998ea98cb89be0af3b64
products:
  - Financial Services
---

# Actionable List Definitions Records

The response representation of an actionable list definition along with the associated records, column metadata, and pagination details.

## JSON Example


```nolang
{
  "pageLimit": 200,
  "offset": 0,
  "count": 1250,
  "orderBy": "Name",
  "sortOrder": "ASC",
  "queryId": "MTAuMjIuMTQ4LjE4MTo3NDg0%2Fe1025a17-0ff7-bcb9-204c",
  "dataColumns": [
    {
      "dataType": "Text",
      "sourceColumnName": "ID",
      "columnApiName": "Account.Id"
    },
    {
      "dataType": "Text",
      "sourceColumnName": "Name",
      "columnApiName": "Account.Name"
    },
    {
      "dataType": "Number",
      "sourceColumnName": "AnnualRevenue",
      "columnApiName": "Account.AnnualRevenue"
    }
  ],
  "data": [
    {
      "rowData": {
        "Account.Id": "0015g00000ABC123",
        "Account.Name": "Acme Corp",
        "Account.AnnualRevenue": "5000000"
      }
    },
    {
      "rowData": {
        "Account.Id": "0015g00000XYZ789",
        "Account.Name": "Tech Solutions Inc",
        "Account.AnnualRevenue": "2500000"
      }
    }
  ]
}

```

## Properties

|Property Name|Type|Description|
|-------------|----|-----------|
|`count`|Integer|Total number of records that are returned.|
|`data`|Actionable List Definitions Data Row[]|List of rows that are returned. Each row represents a single record, mapping the column names to their specific values. See [Actionable List Definitions Data Row](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-actionable-list-definitions-data-row.md).|
|`dataColumns`|Actionable List Definitions Data Column[]|Details of the dataset columns and their metadata. See [Actionable List Definitions Data Column](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-actionable-list-definitions-data-column.md).|
|`offset`|Integer|Number of records that are skipped before returning results.|
|`orderBy`|String|Name of the column by which the records are sorted.|
|`pageLimit`|Integer|Maximum number of records that are returned on a page.|
|`queryId`|String|A unique identifier that’s used to retrieve the remaining records from a long-running query. If the initial request doesn't return the complete dataset, the response includes a new query ID. Pass this latest query ID in your subsequent request to fetch the next batch of results.|
|`sortOrder`|String|Direction by which the result is sorted, such as ascending or descending.|

