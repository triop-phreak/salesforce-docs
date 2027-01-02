---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e0ea7323b2574509b9b0804ef893032de55f308f6400e6d7edd18db3d2a90494
title: Invoice Ingestion Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-invoice-ingestion-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-invoice-ingestion-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 925f9e1ea620745a1ee5e41588b9ff83bcc391a0fa6dc60dd2859e1a218fe61a
products:
  - Revenue Cloud
---

# Invoice Ingestion Details

Output representation of the details of a generated invoice.

## JSON Example


```nolang
{
  "invoices": [
    {
      "errors": null,
      "invoiceId": "3ttxx0000000GRNAA2",
      "requestIdentifier": "16e80fbc-e7b3-4462-9439-745647fcf0a8",
      "statusURL": "/services/data/v63.0/sobjects/AsyncOperationTracker/16Pxx0000004Gz2EAE",
      "success": true
    }
  ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Invoice Ingestion Output Error](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-invoice-ingestion-output-error.md)[]|Details of the errors if the request was unsuccessful.|Small, 63.0|63.0|
|`invoice​Id`|String|ID of the Invoice record that’s created in Salesforce.|Small, 63.0|63.0|
|`request​Identifier`|String|Unique request identifier that can be used to poll the async request.|Small, 63.0|63.0|
|`status​URL`|String|Status URL for tracking the estimated tax callout operation.|Big, 63.0|63.0|
|`success`|Boolean|Indicates whether the API request was successful (`true`) or not (`false`).|Small, 63.0|63.0|

