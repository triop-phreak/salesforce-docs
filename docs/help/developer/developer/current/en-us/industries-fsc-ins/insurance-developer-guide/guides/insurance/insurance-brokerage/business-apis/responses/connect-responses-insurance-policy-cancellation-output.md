---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cf347144049a2225319ac249464025161f8ba5aa65f39686aed46e90d68d0dc7
title: Insurance Policy Cancellation Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/responses/connect-responses-insurance-policy-cancellation-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-policy-cancellation-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 38865076d8b44f0c784f3ac19dc677484d5a09b33419ef03f72fb3d7f2c4b6c5
products:
  - Insurance
---

# Insurance Policy Cancellation Response

Output representation details of the cancel policy request.

## JSON Example

This example shows a sample success response.


```nolang
{
    "errors": [],
    "impactedPolicyVersions": ["0YTxx0000000002GAA", "0YTxx0000000003GAA"],
    "transactionId": "a1xx0000000001AAA"
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Error Response](https://developer.salesforce.com/docs/platform/connect-rest-api/guide/connect_error_responses.html)|List of errors encountered during the processing of the API request.|Small, 67.0|67.0|
|`impactedPolicyVersions`|List\<String>|List of insurance policy version IDs impacted by the cancellation.|Small, 67.0|67.0|
|`transactionId`|String|Unique identifier of the transaction record that's created for the policy cancellation process.|Small, 67.0|67.0|

