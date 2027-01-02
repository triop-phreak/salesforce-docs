---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b9c93dd45fd4391740ca4ebf6caa0bee65ec504fdd9183af4e9e0a6d0503e41b
title: Policy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/business-apis/responses/connect-responses-policy-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-policy-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 562ac3e26cb861800a8241143d4125529d82a793fa5d323340fbe72d868f7ca3
products:
  - Insurance
---

# Policy

Output representation of policy details.

## JSON Example

This request shows a sample success response.


```nolang
{
    "policyId": "0YTxx0000000253GAA"
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Error Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-error-output.md)|List of errors that occurred during the processing of the API request.|Small, 63.0|63.0|
|`originalPolicyId`|String|ID of the original policy.|Small, 63.0|63.0|
|`policyId`|String|ID of the issued or endorsed policy.|Small, 63.0|63.0|

