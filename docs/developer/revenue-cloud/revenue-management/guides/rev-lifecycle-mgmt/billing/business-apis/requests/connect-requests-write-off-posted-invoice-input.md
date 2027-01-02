---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 49f0270a874d846a7e6aebba661148cd46e10682223b22ef21ed1de7d66fc935
title: Posted Invoice Write-Off Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/requests/connect-requests-write-off-posted-invoice-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-write-off-posted-invoice-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9150c32a0b7251218bed81e864d9f15957b3b8db9f64fcf91eb9c5b8677f40f7
products:
  - Revenue Cloud
---

# Posted Invoice Write-Off Input

Input representation of the details of the request to write off a posted invoice. This representation includes invoice details such as invoice ID and reason for writing off invoices.

## JSON Example


```nolang
{
  "invoices": [
    {
      "invoiceId": "3ttxx00000000cjAAA",
      "reasonCode": "Bad Debt",
      "description": "Bad Debt"
    },
    {
      "invoiceId": "3ttxx00000000cjAAA",
      "reasonCode": "Concession",
      "description": "Concession"
    }
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`invoiceId`|String|ID of the invoice record that you want to write off.|Required|64.0|
|`reason`|String|Reason for writing off invoices.|Optional|64.0|
|`reason​Code`|String|Code that categorizes the write-off reason. For example, if the reason for the invoice write-off is a disputed amount, the reason code can be Disputed Amount (DA).|Required|64.0|

