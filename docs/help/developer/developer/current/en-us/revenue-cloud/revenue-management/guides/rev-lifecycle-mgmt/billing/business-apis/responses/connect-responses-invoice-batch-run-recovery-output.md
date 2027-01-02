---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a4c5951707a2de8f6bd207c264baf5d099bb30e84760daff98b145d32834043
title: Invoice Batch Run Recovery
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-invoice-batch-run-recovery-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-invoice-batch-run-recovery-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1f7a30783d80e5ccd661f5bc9b551f28e6925f9b4ab2467ba214215042d1fa4d
products:
  - Revenue Cloud
---

# Invoice Batch Run Recovery

Output representation of the details of the invoice batch run recovery record.

## JSON Example


```nolang
{
  "invoiceBatchRunRecoveryId": ["0wBxx0000004TtwGAU"]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`invoiceBatchRun​RecoveryId`|String|ID of the invoice batch run recovery record for the specified invoice batch run. This record represents the background recovery process.|Small, 62.0|62.0|

