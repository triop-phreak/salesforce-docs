---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d4d2432efcc10b93a85a07d5517c220192262970739b5127ca1a0d038fcb8c2f
title: Get Measure Exports
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/cgcloud-realtime-reporting/apex-tpm-get-measure-export.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/apex-tpm-get-measure-export.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 491d8cb4a4979fdb72e4d6aa89fec48a8c043312617d247f9159e58f185b838e
products:
  - Consumer Goods
---

# Get Measure Exports

Retrieves the list of the exports scheduled for a particular period. This list provides an overview of the scheduled exports and identifies the exports to be aborted.

## Sample Apex Code Snippet


```nolang
OffPlatformCallout request = new OffPlatformCallout('GET_MEASURE_EXPORTS','0001');
Map<String, String> data = new Map<String, String>();
data.put('days','1');
data.put('state', 'Aborted');
OffPlatformCalloutResponse response = request.execute(TransactionHandler.getTransactionIdentifier(), data, null);
System.debug(response);
```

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

