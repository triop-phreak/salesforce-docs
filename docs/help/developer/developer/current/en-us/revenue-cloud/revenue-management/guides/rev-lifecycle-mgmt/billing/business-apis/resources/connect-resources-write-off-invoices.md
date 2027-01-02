---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ffff507d2a7174c4c568b3f25a44fcfe5fb72b91176f4ea0a4bdf84fefc88a5f
title: Posted Invoice List Write-Off (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/resources/connect-resources-write-off-invoices.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-write-off-invoices.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 07c36a58e235680a2a764a06d102e47b206c8c7499dc2c9d5344f3a868ddd21e
products:
  - Revenue Cloud
---

# Posted Invoice List Write-Off (POST)

Create credit memos with the total charge amount on the invoice as the write-off amount and close the invoice.

You can write off invoices to maintain accurate financial records and to prioritize invoices with a higher probability of payment, which is essential for compliance with accounting standards.

## Special Access Rules

To use this API, you need the Billing Operations User or Credit Memo Operations User permission set.

## Resource


```nolang
/commerce/invoicing/invoices/actions/write-off
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/commerce/invoicing/invoices/actions/write-off
```

## Available Version

64.0

## HTTP Methods

POST

## Request Body for POST

**JSON Example**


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

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`invoices`|[Posted Invoice Write-Off Input](https://developer.salesforce.com/docs/revenue/revenue-management/requests/connect-requests-write-off-posted-invoice-input.md)[]|Details of the invoices that you want to write off.|Required|64.0|

## Response Body for POST

[Posted Invoice List Write-Off](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-write-off-posted-invoice-list-output.md)

