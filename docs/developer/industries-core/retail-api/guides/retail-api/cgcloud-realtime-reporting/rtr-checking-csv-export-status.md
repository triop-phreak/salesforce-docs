---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1bc5d5970a9a4ed1d45524eb732095955c7e7869a8845b9aaed57a6c965709d1
title: Checking CSV Export Status
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/cgcloud-realtime-reporting/rtr-checking-csv-export-status.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/rtr-checking-csv-export-status.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9006a7db61ee358b4dde756ac9ef79973a363f4fc73d403c98d7f65cfc9b3610
products:
  - Consumer Goods
---

# Checking CSV Export Status

The next step is to check the status of this export.

As soon as it's ready (that is, "Status" = "Ready"), you can continue with the actual download of the file.

## Sample Apex Request:


```nolang

<namespace>.OffPlatformCallout request = new <namespace>.OffPlatformCallout('GET_RTR_EXPORT_STATUS','0001');
Map<String, String> params = new Map<String, String>();
params.put('csvGuid', '<CSV Guid received as response from Triggering CSV Export>');
<namespace>.OffPlatformCalloutResponse response = request.execute(<namespace>.TransactionHandler.getTransactionIdentifier(), params, null);

```

## Sample Response


```nolang
{
  "Status": "Ready",
  "RequestDate": "2021-09-14T13:33:29.000Z",
  "MetaName": "AccountAndPromotionMeasures",
  "BusinessYear": 2020,
  "Statistics": {
    "csvGuid": "94f49a3f-37bc-4794-8051-123456789",
    "jobStartTime": "Tue, 14 Sep 2021 13:34:02 GMT",
    "hasDelta": false,
    "deltaToCsvGuid": null,
    "metaName": "AccountAndPromotionMeasures",
    "metaVersion": 8,
    "totalAccounts": 1,
    "totalCategories": 6,
    "dimDataRetrievalDuration": 1188,
    "numRecords": 0,
    "numAccountCategoryKeys": 6,
    "runDuration": 1592,
    "processedAccountCategories": 6,
    "jobCompletionTime": "Tue, 14 Sep 2021 13:34:06 GMT",
    "jobDuration": 4734
  },
  "FullExport": "tpm/long/export/full/94f49a3f-37bc-4794-8051-396f545500eb.csv.gz",
  "DeltaExport": "tpm/long/export/delta/94f49a3f-37bc-4794-8051-396f545500eb.csv.gz"
}
```

