---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 43ba60571caf06f1561cdf699c74eaaa3b1568e8821699b336f53c8920dad641
title: Get Measure Exports
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/resources/connect-resources-fetch-status-scheduled-exports.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/connect-resources-fetch-status-scheduled-exports.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c385c8c6871172d68428309ba7549949ec92c1092b0826c7b1a14257291a4bcf
products:
  - Consumer Goods
---

# Get Measure Exports

Uses the GET method to retrieve the list of the exports scheduled for a particular period.

This list provides an overview of the scheduled exports and identifies the exports to be aborted. It takes Days and State as the query parameters.

## Resource

`/measures/exports?days=<days>&state=<states>`

## Available Version

65.0 and later

## HTTP Method

GET

-   **[Get Measure Exports Input](https://developer.salesforce.com/docs/industries/retail-api/requests/connect-request-fetch-status-scheduled-exports.md)**  


    Query paramters for Get Measure Exports API.

-   **[Get Measure Exports Output](https://developer.salesforce.com/docs/industries/retail-api/responses/connect-response-fetch-status-scheduled-exports.md)**  


    Response body for Get Measure Exports API.


## Query Parameters

|Parameter|Type|Description|Required or Optional|Available Version|
|---------|----|-----------|--------------------|-----------------|
|`days`|String|Enter the number of days between 1 and 7 to retrieve the list of exports. The API request uses this input as a reference point to calculate start date and the day request is being sent as a reference point for end date.|Required|65.0|
|`state`|String|Enter the CSV export's state. For multiple states, provide the inputs in comma-separated values (CSV) format. The supported values are: <ul><li>Queued</li><li>InProgress</li><li>Aborted</li><li>Ready</li><li>Error</li></ul>|Required|65.0|

## Response Body


```nolang


[
    {
        "Status": "Ready",
        "RequestDate": "2025-03-19T06:35:04.000Z",
        "csvGuid": "25439edc-3b83-44ed-a15c-f122af21335c",
        "salesorg": "0001",
        "MetaName": "PromotionDataExportCustom",
        "BusinessYear": 2024,
        "Statistics": {
            "csvGuid": "25439edc-3b83-44ed-a15c-f122af21335c",
            "jobStartTime": "Wed, 19 Mar 2025 12:05:30 GMT",
            "hasDelta": false,
            "deltaToCsvGuid": null,
            "metaName": "PromotionDataExportCustom",
            "metaVersion": 3,
            "totalAccounts": 1,
            "totalCategories": 6,
            "dimDataRetrievalDuration": 557,
            "numRecords": 1554,
            "numAccountCategoryKeys": 6,
            "runDuration": 1016,
            "processedAccountCategories": 6,
            "jobCompletionTime": "Wed, 19 Mar 2025 12:05:32 GMT",
            "jobDuration": 2255
        },
        "FullExport": "full/25439edc-3b83-44ed-a15c-f122af21335c.csv.gz",
        "DeltaExport": "delta/25439edc-3b83-44ed-a15c-f122af21335c.csv.gz"
    },
    {
        "Status": "Queued",
        "RequestDate": "2025-03-19T09:01:50.000Z",
        "MetaName": "PromotionDataExportCustom",
        "csvGuid": "25439edc-3b83-44ed-a15c-f122af21335c",
        "salesorg": "0001",
        "BusinessYear": 2024,
        "Statistics": null
    }
]
```

