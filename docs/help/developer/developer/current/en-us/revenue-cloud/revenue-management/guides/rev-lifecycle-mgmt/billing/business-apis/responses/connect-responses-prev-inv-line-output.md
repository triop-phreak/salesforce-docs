---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5137bfbdf4de36d83c0edd931ab590925324b6491ce253010873dee86dbc9b41
title: Invoice Line Preview
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-prev-inv-line-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-prev-inv-line-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b97ba5b665320d914a6d6e75baa7c23f68351cae6880aacd09cb6d978d8603b2
products:
  - Revenue Cloud
---

# Invoice Line Preview

Output representation of the invoice line preview result.

## JSON Example


```nolang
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
      ]
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`billing​Frequency`|String|The frequency at which the invoice line is created for the billing transaction.|Big, 63.0|63.0|
|`endDate`|String|The end date of the billing for the service for invoice lines made from a time-based service.|Big, 63.0|63.0|
|`line​Amount`|String|The amount of the invoice line.|Big, 63.0|63.0|
|`product​Name`|String|The name of the product that was charged or ordered to create the invoice line.|Big, 63.0|63.0|
|`quantity`|String|The number of units of the order product that created the invoice line.|Big, 63.0|63.0|
|`startDate`|String|The first date of the billing for the service for invoice lines made from a time-based service.|Big, 63.0|63.0|
|`taxAmount`|String|The tax amount for the invoice line.|Big, 63.0|63.0|
|`unitPrice`|String|The price for one unit of the item on the invoice line.|Big, 63.0|63.0|

