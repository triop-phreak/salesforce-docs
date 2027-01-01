---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b08e8ffb07ac3b88184abef83d0dad458dc38893c9f0ef72432f7e54893643fb
title: Check Export Status
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_check_export_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_check_export_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5960bee4f23c6566a0bfd4e2148691b54bdd7e83d784cbbdea41c4af2329eaea
description: To check the status of the export, use this Apex call.
products:
  - Consumer Goods
release: "264"
---
# Check Export Status

To check the status of the export, use this Apex call.

As soon as it's ready (that is, "Status" = "Ready"), you can continue with the actual download of the file.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note Replace <REQUEST\_ID> with the GUID that was generated when you triggered the export. Replace <NAMESPACE>,and <SALES\_ORG\_NAME> with values specific to your org.

**Sample Apex Request**

```
Map<String, String> params = new Map<String, String>();
params.put('csvGuid', '<REQUEST_ID>'); // example '11b19630-08f0-4f57-8e14-1778c0d3abde'
<NAMESPACE>.OffPlatformCallout request = new <NAMESPACE>.OffPlatformCallout('GET_RTR_EXPORT_STATUS','<SALES_ORG_NAME>'); // Example '0001'
<NAMESPACE>.OffPlatformCalloutResponse response = request.execute(<NAMESPACE>.TransactionHandler.getTransactionIdentifier(), params, null);
System.debug('execution information:' + response);
```

**Sample Response**

```
{
    "Status": "Ready",
    "RequestDate": "2025-11-26T10:14:57.000Z",
    "MetaName": "DCTest1",
    "BusinessYear": null,
    "Statistics":
    {
        "periodsExports":
        {
            "status": "completed",
            "filesCreated": 1,
            "recordExported": 477,
            "durationInSeconds": 0.027
        },
        "productsExports":
        {
            "status": "completed",
            "filesCreated": 1,
            "recordExported": 17225,
            "durationInSeconds": 0.121
        },
        "kpisetsExports":
        {
            "status": "completed",
            "filesCreated": 1,
            "recordExported": 162,
            "durationInSeconds": 0.173
        },
        "accountwdspExports":
        {
            "status": "completed",
            "filesCreated": 1,
            "recordExported": 1,
            "durationInSeconds": 0.005
        },
        "promotionmeasuresDeletedRecordsExports":
        {
            "status": "completed",
            "filesCreated": 1,
            "recordExported": 5,
            "durationInSeconds": 0.005
        },
        "promotionmeasuresExports":
        {
            "status": "completed",
            "filesCreated": 1,
            "recordExported": 20,
            "durationInSeconds": 0.026
        },
        "filesUpload":
        {
            "status": "completed",
            "filesUploaded": 6
        },
        "filesProcessing":
        {
            "parquetFileCreatedCount": 2
        },
        "totalDurationInSeconds": 92.502,
        "lastProcessedWatermark": "2025-11-26T10:14:57.000Z"
    },
    "FullExport": null,
    "DeltaExport": null,
    "Object": "promotionmeasures",
    "ExportWatermark": "2025-11-26T10:14:57.000Z"
}
    
```

- **status**: The export status: Queued, InProgress, Ready, or Error.
- **ExportWatermark**: The timestamp up to which TPM data is exported.
- **lastProcessedWatermark**: The timestamp up to which TPM data is processed.
- The response also includes details such as Parquet file creation and export duration.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note You can ignore metadata sections such as periodExports, productExports, kpisetsExports, and accountwdspExports.