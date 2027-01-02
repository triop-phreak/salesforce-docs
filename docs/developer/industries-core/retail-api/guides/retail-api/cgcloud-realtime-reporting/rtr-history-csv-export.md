---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 614a10a2c97645432d63b1c2873634c2736a1b2509e4e9a31fdcdc42fbd462a4
title: Retrieving CSV Export
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/cgcloud-realtime-reporting/rtr-history-csv-export.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/rtr-history-csv-export.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c567adbe0968d9bcaf1c9070d83f76afd2649b49c39035cb9febf457022378f8
products:
  - Consumer Goods
---

# Retrieving CSV Export

You can fetch the history of the CSV export by making an Apex call.

## Sample Apex Request


```nolang

<namespace>.OffPlatformCallout request = new <namespace>.OffPlatformCallout('GET_RTR_EXPORT_HISTORY','0001');
Map<String, String> params = new Map<String, String>();
params.put('metaname', 'ReportData0001');
<namespace>.OffPlatformCalloutResponse response = request.execute(<namespace>.TransactionHandler.getTransactionIdentifier(), params, null);

System.debug(response);
```

## Sample Response


```nolang
[
  {
    "csvGuid": "e9b73d84-2a08-4815-a6ff-88a787dc007a",
    "metaname": "ReportData0001",
    "metaversion": 1,
    "businessyear": 2022,
    "salesorg": "0001",
    "status": "Ready",
    "fullExportFile": "full/e9b73d84-2a08-4815-a6ff-88a787dc007a.csv.gz",
    "deltaExportFile": "delta/e9b73d84-2a08-4815-a6ff-88a787dc007a.csv.gz",
    "fileexpiry": "2022-06-15T08:20:35.000Z",
    "commitdate": "2022-05-16T08:24:53.000Z",
    "deltaAgainst": "c32a1252-ee4d-457d-98b2-3f72029c1722",
    "statistics": {
      "csvGuid": "e9b73d84-2a08-4815-a6ff-88a787dc007a",
      "jobStartTime": "Mon, 16 May 2022 08:21:24 GMT",
      "hasDelta": true,
      "deltaToCsvGuid": "c32a1252-ee4d-457d-98b2-3f72029c1722",
      "metaName": "ReportData0001",
      "metaVersion": 1,
      "totalAccounts": 1,
      "totalCategories": 6,
      "dimDataRetrievalDuration": 1401,
      "numRecords": 1392,
      "numAccountCategoryKeys": 6,
      "runDuration": 2032,
      "processedAccountCategories": 6,
      "jobCompletionTime": "Mon, 16 May 2022 08:21:27 GMT",
      "jobDuration": 2441
    }
  }
]
```

