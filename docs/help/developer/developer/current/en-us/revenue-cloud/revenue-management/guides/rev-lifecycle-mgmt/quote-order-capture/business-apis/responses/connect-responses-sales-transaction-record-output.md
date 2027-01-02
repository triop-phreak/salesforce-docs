---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c40b3a6d289577f9d9fed9c631b1f29eba6f6272d4afaac10ace8338d5e9c749
title: Sales Transaction Record
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/responses/connect-responses-sales-transaction-record-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-sales-transaction-record-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 658ebd08f55e4d4430547eb5591a0733de849ed2a444b246238fee8aa84cb658
products:
  - Revenue Cloud
---

# Sales Transaction Record

Generic output representation for any sales transaction record type.

## JSON Example


```nolang
{
  "response": {
    "records": {
      "Quote": [
        {
          "data": {
            "Id": "0Q05g000000AJK954",
            "Name": "Sample Quote",
            "Status": "Draft",
            "TotalPrice": 1500
          }
        }
      ],
      "QuoteLineItem": [
        {
          "data": {
            "Id": "0QL5g000000DEF456",
            "Product2Id": "01t5g000000GUE752",
            "Quantity": 2,
            "UnitPrice": 750,
            "TotalPrice": 1500
          }
        }
      ]
    }
  },
  "isSuccess": true,
  "errorResponse": []
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`data`|Map\<String, Object>|Represents the data map for any sales transaction record.|Small, 65.0|65.0|

