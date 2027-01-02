---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: afea198cea49010ed0bf33c0ae9bb59f0d9c1645d18ad9820cdf191cfb2ff356
title: Insurance Policy Draft Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/responses/connect-responses-insurance-policy-draft-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-policy-draft-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4a5b0cef8bc6e6c4dc26fcb180b54ab69ff5cf193f596950cf2ddb4d57f64d4c
products:
  - Insurance
---

# Insurance Policy Draft Response

Output representation details of the endorsement draft policy request.

## JSON Example

This example shows a sample success response.


```nolang
{
    "errors": [],
    "policyId": "0YTxx0000000001GAA"
}
```

This example shows a sample error response.


```nolang
{
    "errors": [{ "code": "SF-INS-BRKG-00010", "message": "Ensure that policy is in Draft - Endorse stage to endorse a policy." }],
    "policyId": "0YTxx0000000001GAA"
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Error Response](https://developer.salesforce.com/docs/platform/connect-rest-api/guide/connect_error_responses.html)|List of errors encountered during the processing of the API request.|Small, 67.0|67.0|
|`policyId`|String|ID of the insurance brokerage policy for which a draft endorsement is created.|Small, 67.0|67.0|

