---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d88428d46668170a2feba63a6b9360454ef13a750d9691cfc670a475c3a9ff17
title: Posted Invoice List Write-Off
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-write-off-posted-invoice-list-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-write-off-posted-invoice-list-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a116c0b45682fbda07cf460af1906034cb248f4b65509886b0f4336baa2d52b6
products:
  - Revenue Cloud
---

# Posted Invoice List Write-Off

Output representation of the list of invoices that are written off.

## JSON Example


```nolang
{
  "result": [
    {
      "requestIdentifier": null,
      "invoiceId": "3t00000000CwAGI",
      "success": false,
      "errors": {
        "errorcode": "INVALID_API_INPUT",
        "errorMessage": "Reason is missing."
      }
    },
    {
      "requestIdentifier": 37612787,
      "invoiceId": "3t00000000CwAAI",
      "success": true,
      "errors": {
        "errorcode": null,
        "errorMessage": null
      }
    }
  ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`result`|[Posted Invoice Write-Off ](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-write-off-posted-invoice-output.md)[]|Details of the invoices for which the write-off process is initiated.|Big, 64.0|64.0|

