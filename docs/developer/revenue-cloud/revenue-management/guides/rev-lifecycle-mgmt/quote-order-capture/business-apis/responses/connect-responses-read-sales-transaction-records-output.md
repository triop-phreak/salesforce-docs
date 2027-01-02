---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6063df5d62f8d92347dc1f0b1a0bb53d281bf10dac58413af42e80567b61ecdc
title: Read Sales Transaction Records
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/responses/connect-responses-read-sales-transaction-records-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-read-sales-transaction-records-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a2ed12cca338618446e9ca37d1e060040d9cb424365b48595ed224475453ee04
products:
  - Revenue Cloud
---

# Read Sales Transaction Records

Output representation of the details of a map of keys and associated values. The keys are record type names, such as a Quote or QuoteLineItem, and values are lists of records of that type.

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
|`records`|Map\<String, [Sales Transaction Record](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-sales-transaction-record-output.md)>>|Map of record type names to the list of records.|Small, 65.0|65.0|

