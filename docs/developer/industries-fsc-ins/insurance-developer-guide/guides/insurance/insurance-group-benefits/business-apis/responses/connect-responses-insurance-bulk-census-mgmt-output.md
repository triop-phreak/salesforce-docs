---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 54d9de9b5318476ce9dc9e3b46c17ac4a5b6079142fb9ead3dc48fad636c73c2
title: Bulk Group Census Management
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/responses/connect-responses-insurance-bulk-census-mgmt-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-bulk-census-mgmt-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 03f7277889fe08c78d3782edf096dfd907286eaf41f9ac08cffdd64636cd4782
products:
  - Insurance
---

# Bulk Group Census Management

Output representation for the bulk processing of employee census data.

## JSON Example


```nolang
{
  "errors": [],
  "isSuccess": true,
  "requestId": "a1Bxx000000001aEAA"
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[ConnectApi.ErrorResponse](https://developer.salesforce.com/docs/atlas.en-us.258.0.chatterapi.meta/chatterapi/connect_responses_error_response.htm)|List of errors that contains a message and an error code.|Small, 65.0|65.0|
|`isSuccess`|Boolean|Indicates whether the request is successful (`true`) or not (`false`).|Small, 65.0|65.0|
|`requestId`|String|ID of the asynchronous job request.|Small, 65.0|65.0|

