---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6717fe9e63113374b076d856fd62b5cf28d6f625ef542714a845be421805ce05
title: Status
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/responses/connect-responses-status.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-status.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ebf84687af4704684a7b4c6d1443a912456accdcb300a513cbfad860ab6ff3f9
products:
  - Revenue Cloud
---

# Status

Output representation of the status of the request.

## JSON Example


```nolang
"status": {
    "code": "200",
    "errors": [],
    "message": "Successfully fetched the catalog records."
  }
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`code`|String|Code of the error message.|Small, 60.0|60.0|
|`errors`|[Error](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-epc-error-output.md)[]|Details of the error.|Small, 60.0|60.0|
|`message`|String|Error message.|Small, 60.0|60.0|

