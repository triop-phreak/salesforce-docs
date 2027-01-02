---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 14aaa5d329fea3c9884532b17ca8c8fceb3be5024b8630aa8feb4b5ca5277f08
title: Abort Export Process
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/cgcloud-realtime-reporting/apex-tpm-abort-export.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/apex-tpm-abort-export.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6ef517ceda06b35cd0bff345a6ac3396c3490973cc361305abc72f029d74fa8f
products:
  - Consumer Goods
---

# Abort Export Process

Sets the state of a CSV export process to Aborted. When a CSV export process is running for a longer duration than expected, it consumes resources and blocks the scheduling of new exports. The following Abort Export code snippet unblocks the scheduling by aborting the export process.

## Sample Apex Code Snippet


```nolang
OffPlatformCallout request = new OffPlatformCallout('ABORT_EXPORT_PROCESS','0001');
Map<String, String> data = new Map<String, String>();
data.put('csvGuid','11b19630-08f0-4f57-8e14-1778c0d3abde');
data.put('metaname', 'IntegrationExportPromotion');
OffPlatformCalloutResponse response = request.execute(TransactionHandler.getTransactionIdentifier(), data, null);
System.debug(response);
```

## Response


```nolang
{
"message":"Abort Export is scheduled successfully."
}
```

