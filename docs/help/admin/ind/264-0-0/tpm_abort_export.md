---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2944eef08f917bfdac13fec0757cc4ce88a402892e651341bd84223a5b3800b9
title: Abort Export Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_abort_export.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_abort_export.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e32b9041a0c80088d62288f84036414f3ba1487bec5179920d87eacb2c50e21
description: When an export process is running for a longer duration than expected, it consumes resources and blocks the scheduling of new exports. The following Abort Export code snippet unblocks the scheduling by aborting the export process.
products:
  - Consumer Goods
release: "264"
---
# Abort Export Process

When an export process is running for a longer duration than expected, it consumes resources and blocks the scheduling of new exports. The following Abort Export code snippet unblocks the scheduling by aborting the export process.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note Replace <NAMESPACE>,<METADATA\_INTERNAL\_NAME>, and <SALES\_ORG\_NAME> with values specific to your org.

**Sample Apex Request**

```
<NAMESPACE>.OffPlatformCallout request = new <NAMESPACE>.OffPlatformCallout('ABORT_EXPORT_PROCESS','<SALES_ORG_NAME>'); // Example '0001'
Map<String, String> data = new Map<String, String>();
data.put('csvGuid','<REQUEST_ID>'); // example '11b19630-08f0-4f57-8e14-1778c0d3abde'
data.put('metaname', '<METADATA_INTERNAL_NAME>'); // example DCTest1
<NAMESPACE>.OffPlatformCalloutResponse response = request.execute(<NAMESPACE>.TransactionHandler.getTransactionIdentifier(), params, null);
System.debug('execution information:' + response);
```