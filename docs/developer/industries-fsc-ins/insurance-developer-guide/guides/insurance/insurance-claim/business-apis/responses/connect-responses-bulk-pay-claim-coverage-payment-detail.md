---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8051300bd9e168949e5a6f2b8d7d594ac336839466a152bf5d0d426f2166eeee
title: Bulk Pay Claim Coverage Payment Details Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/responses/connect-responses-bulk-pay-claim-coverage-payment-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-bulk-pay-claim-coverage-payment-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ec5f1c1ab4abc0bb8ced674039cde97b71c9b4d9512d7b36581919c07b43dc9b
products:
  - Insurance
---

# Bulk Pay Claim Coverage Payment Details Response

Output representation of the details of the bulk pay CCPD API call. The API returns a system-generated request ID for tracking asynchronous processing, and any errors reported for the operation.

## JSON Example


```nolang
{
  "requestId": "0X0djiwoed",
  "isSuccess": true,
  "errors": []
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Error Detail](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-error-details.md)[]|Errors that are returned when the bulk pay operation fails or when individual records cannot be processed. Empty when there are no errors to report.|Big, 67.0|67.0|
|`isSuccess`|Boolean|Indicates whether the API operation completed successfully (`true`) or not (`false`).|Big, 67.0|67.0|
|`requestId`|String|System-generated ID that identifies the asynchronous bulk payment processing work to track the job status.|Big, 67.0|67.0|

