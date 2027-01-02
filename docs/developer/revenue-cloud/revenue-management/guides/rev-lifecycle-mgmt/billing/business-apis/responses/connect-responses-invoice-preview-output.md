---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9fc963422072d93144877fa2c2066c2158bb812b74507e2135e8be8ee14c534c
title: Invoice Preview Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-invoice-preview-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-invoice-preview-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9655d9df0ce20291b0d551512e0e7fb5693a7d74fe0994aa9eca28a2de9b09cf
products:
  - Revenue Cloud
---

# Invoice Preview Result

Output representation of the list of preview invoices that are generated for the billing transaction.

## JSON Example


```nolang
{
  "invoiceDetailList": [
    {
      "accountId": "001Z6000005aQj8",
      "currencyIsoCode": "USD",
      "dueDate": "2025-01-03",
      "invoiceDate": "2024-12-04",
      "invoiceLineDetailList": [
        {
          "billingFrequency": "OneTime",
          "chargeAmount": "1990.00",
          "endDate": "2024-07-18",
          "lineAmount": "2189.00",
          "productName": "Laptop",
          "quantity": "10.0",
          "startDate": "2024-07-18",
          "taxAmount": "199.0",
          "unitPrice": "199.0"
        }
      ],
      "totalAmount": "1990.00",
      "totalAmountWithTax": "2189.00",
      "totalTaxAmount": "199.0"
    }
  ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`invoice​Detail​List`|[Invoice Preview](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-prev-inv-output.md)[]|Details of the invoices that are generated for the billing transaction.|Big, 63.0|63.0|

