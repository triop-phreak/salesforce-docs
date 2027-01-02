---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 10d4476f1f4bf2d8ded8d88fd6b0524028b25b80093b1a0d70b176a16122645e
title: Posted Invoice Write-Off Error
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-write-off-posted-invoice-output-error.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-write-off-posted-invoice-output-error.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 752998055bc9e2e6d3d8692ba770548fc6696d49be112ccaecfad50498a62f60
products:
  - Revenue Cloud
---

# Posted Invoice Write-Off Error

Output representation of the error response that's associated with a request to write off a posted invoice.

## JSON Example


```nolang
{
  "errors": {
    "errorcode": "INVALID_API_INPUT",
    "errorMessage": "Reason is missing"
  }
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errorCode`|String|Code that represents the error.|Small, 64.0|64.0|
|`error​Message`|String|Message that describes the error.|Small, 64.0|64.0|

