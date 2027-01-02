---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1df8eb29770e5be42e8351d2144f8942ac918a9b4e0897e8ea34dfa7beeb94a8
title: Invoice Ingestion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-invoices-ingestion-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-invoices-ingestion-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 35f5cc825de6d76eca19677960c68a3b04bc9ba2ce189ab016c0fcdf3ab4557a
products:
  - Revenue Cloud
---

# Invoice Ingestion

Output representation of the details of the generated invoices.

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
|`invoices`|[Invoice Ingestion ](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-invoice-ingestion-output.md)[]|Result that contains the details for each generated invoice.|Big, 63.0|63.0|

