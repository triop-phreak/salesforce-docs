---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 64404d43cf9eb14ce687c1a93eeb00e651e95df72e3a44f2f6bd3ef9282c39c4
title: Invoice Preview
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-prev-inv-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-prev-inv-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 80763851c29a33c8aeba0a451e15f58786ef35745be487768e792845894e4e56
products:
  - Revenue Cloud
---

# Invoice Preview

Output representation of the invoice preview result.

## JSON Example


```nolang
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
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`accountId`|String|The account ID of the billing transaction.|Big, 63.0|63.0|
|`currency​Code`|String|The currency code for the amount fields.|Big, 63.0|63.0|
|`dueDate`|String|The date by when the customer must pay an invoice that’s generated for the billing transaction.|Big, 63.0|63.0|
|`invoiceDate`|String|The date when an invoice that’s generated for the billing transaction is posted.|Big, 63.0|63.0|
|`invoiceLines`|[Invoice Line Preview](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-prev-inv-line-output.md)[]|The details of the invoice lines related to the invoices that are generated for the billing transaction.|Big, 63.0|63.0|
|`totalAmount`|String|The sum of the total amount on the invoice lines of an invoice that’s generated for the billing transaction.|Big, 63.0|63.0|
|`total​Amount​WithTax`|String|The sum of the total amount including tax on the invoice lines of an invoice that’s generated for the billing transaction.|Big, 63.0|63.0|
|`totalTax​Amount`|String|The sum of the tax amount on the invoice lines of an invoice that’s generated for the billing transaction.|Big, 63.0|63.0|

