---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 722a55c404f83a54ca54ffe4c8d5f4377e2e6400c4a0c92b96bd8c05a37384ad
title: Posted Invoice List Write-Off Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/requests/connect-requests-write-off-posted-invoice-list-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-write-off-posted-invoice-list-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4550d2d5c0cc81d32d075ff3e91726cc94053f6fba3d03369451e7c55126e853
products:
  - Revenue Cloud
---

# Posted Invoice List Write-Off Input

Input representation of the request to write off a list of posted invoices. This representation includes the details of invoices that you want to write off.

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
|`invoices`|[Posted Invoice Write-Off Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-write-off-posted-invoice-input.md)[]|Details of the invoices that you want to write off.|Required|64.0|

