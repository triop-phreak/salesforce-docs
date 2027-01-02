---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 16708b94153f02de24c647d2f2f237a8892e06d49b37277151870d0863259784
title: Get Measure Exports Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/responses/connect-response-fetch-status-scheduled-exports.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/connect-response-fetch-status-scheduled-exports.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6356c0cb4721142cb1f1bda5c38dddebf775ba8c6e35244929b364678f8903af
products:
  - Consumer Goods
---

# Get Measure Exports Output

Response body for Get Measure Exports API.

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

