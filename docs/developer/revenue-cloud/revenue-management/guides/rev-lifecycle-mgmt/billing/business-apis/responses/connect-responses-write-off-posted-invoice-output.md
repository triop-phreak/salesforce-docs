---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b9c20489b4066338d81879e96260810c1a1753e0ad67415a248be3744bdd9cdc
title: Posted Invoice Write-Off
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-write-off-posted-invoice-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-write-off-posted-invoice-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e65743a468a2bc81675e76e1f3598f9e5adf972c8344b216c0e9795772c6c3f8
products:
  - Revenue Cloud
---

# Posted Invoice Write-Off

Output representation of the details of a posted invoice that's written off.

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
        "errorMessage": "Reason is missing"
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
|`errors`|[Posted Invoice Write-Off Error](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-write-off-posted-invoice-output-error.md)[]|If the request fails, this property contains a list of errors.|Small, 64.0|64.0|
|`invoiceId`|String|ID of the invoice record that's written off.|Big, 64.0|64.0|
|`request​Identifier`|String|If the request is successful, this property contains an asynchronous API request identifier for an invoice ID.|Big, 64.0|64.0|
|`success`|Boolean|Indicates whether the invoice write-off request was successful (`true`) or not (`false`).|Big, 64.0|64.0|

