---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8a76d6455e4edde783573a53e8fb5b6f0756b13990cd5711356ae3a93146883c
title: Insurance Policy Reinstatement Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/responses/connect-responses-insurance-policy-reinstatement-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-policy-reinstatement-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ae8948ba1210f55f1d5440b102ca4be37034054cdbccee28f451035cd2e51d75
products:
  - Insurance
---

# Insurance Policy Reinstatement Response

Output representation details of the reinstate policy request.

## JSON Example

This example shows a sample success response.


```nolang
{
    "errors": [],
    "policyId": "0YTxx0000000001GAA",
    "transactionId": "0k9xx00000000CvAAI"
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Error Response](https://developer.salesforce.com/docs/platform/connect-rest-api/guide/connect_error_responses.html)|List of errors encountered during the processing of the API request.|Small, 67.0|67.0|
|`policyId`|String|ID of the policy that's reinstated.|Small, 67.0|67.0|
|`transactionId`|String|Unique identifier of the transaction that's generated during the policy reinstatement process.|Small, 67.0|67.0|

