---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: df295e8ba09624786835644f956814895473603633a6ac0e9535f1e27478bf59
title: Revenue Async Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-revenue-async-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-revenue-async-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ac3c6b132073a46eba4167b62b435c2b99b20acb6ba150038cd1ed24b3698efb
products:
  - Revenue Cloud
---

# Revenue Async Response

Output representation of the result of the API request with the request identifier.

## JSON Example


```nolang
  {
    "errors": null,
    "requestIdentifier": "ae6f23bc-f056-44b7-aa4d-c7f6fc5e0cf4",
    "success": true
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Error Response](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_responses_error_response.htm)|Details of errors, if any.|Big, 62.0|62.0|
|`request​Identifier`|String|Unique identifier of the request.|Big, 62.0|62.0|
|`success`|Boolean|Indicates whether the API request is successful (`true`) or not (`false`).|Big, 62.0|62.0|

