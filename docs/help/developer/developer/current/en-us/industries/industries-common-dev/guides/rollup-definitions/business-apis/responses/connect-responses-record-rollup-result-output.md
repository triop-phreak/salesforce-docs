---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b7ed1c947e1f6acd3337dff1ba962bd74342a214cb3ddb7b389161a5f7f78641
title: Record Rollup Results
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/rollup-definitions/business-apis/responses/connect-responses-record-rollup-result-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-record-rollup-result-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bc77443775dc3c2ec3b2365a79f8319d4bb30cfd6df18cff0b499177bf47b219
products:
  - Industry Solutions
---

# Record Rollup Results

Output representation of the record rollup results.

## JSON Example



```nolang
{
  "columns": [
    {
      "fieldApiName": "Name",
      "displayFormatType": "text",
      "fieldLabel": "Name",
      "sequence": 0,
      "isRedirectionEnabled": true,
      "isSortable": true,
      "isTypeName": true,
      "sortByField": "Name"
    },
    {
      "fieldApiName": "BranchUnit",
      "displayFormatType": "reference",
      "fieldLabel": "Branch Unit",
      "sequence": 4,
      "isRedirectionEnabled": true,
      "isSortable": true,
      "isTypeName": false,
      "sortByField": "BranchUnit.Name"
    }
  ],
  "message": "Successful",
  "rows": [
    {
      "rowData": {
        "Status": "Active",
        "Type": "Savings",
        "Id": "0c7xx000000006TAAQ",
        "FinancialAccountNumber": "*********0001",
        "Name": "John Doe",
        "Case__c": {
          "Id": "Some ID",
          "CaseNumber": "000001"
        }
      }
    }
  ],
  "statusCode": "200",
  "totalResultCount": 1,
  "definitionDisplayName": "Savings Financial Account"
  "lastUpdatedDetails": {
	"errorType": "NOT_FOUND",
	"epochTime": 1733734423000,
	"processingMode": "Batch"
  }
}
```

## Properties

| Property Name            | Type                                                                                                                 | Description                                                                                                                   | Filter Group and Version | Available Version |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `columns`                | [Record Rollup Result Column](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-record-rollup-result-column-output.md)[]                             | List of fields that represent the columns of a table.                                                                         | Small, 61.0              | 61.0              |
| `definition​DisplayName` | String                                                                                                               | Name of the record aggregation definition.                                                                                    | Small, 61.0              | 61.0              |
| `message`                | String                                                                                                               | Message for the HTTP response code.                                                                                           | Small, 61.0              | 61.0              |
| `lastUpdated​Details`    | [Record Rollup Result Last Updated Details](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-record-rollup-result-last-updated-details-output.md)[] | The information about the last time the record rollup results were updated for the specified definition and anchor record ID. | Small, 64.0              | 64.0              |
| `rows`                   | [Record Rollup Result Row](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-record-rollup-result-row-output.md)[]                                   | List of aggregated records that represent the rows of a table.                                                                | Small, 61.0              | 61.0              |
| `statusCode`             | String                                                                                                               | HTTP response code for the request.                                                                                           | Small, 61.0              | 61.0              |
| `totalResult​Count`      | Integer                                                                                                              | Total number of record aggregation results.                                                                                   | Small, 61.0              | 61.0              |
