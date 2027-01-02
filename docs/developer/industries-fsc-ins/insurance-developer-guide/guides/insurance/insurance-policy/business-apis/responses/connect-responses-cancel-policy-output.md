---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c9371ce82a3524aa89f6a53575321ecb65b3921ca076bd11b39c987f87ae56bf
title: Cancel Policy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/business-apis/responses/connect-responses-cancel-policy-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-cancel-policy-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dd4dd780c544f596e014d75f8a2d55f2a22fdc90178cfeb7174c5096fb667053
products:
  - Insurance
---

# Cancel Policy

Output representation of cancel policy details.

## JSON Example


```nolang
{
  "impactedPolicyVersions": [
    "0YTxx000000006TGAQ"
  ],
  "refund": {
    "fee": 15.71,
    "premium": 31.42,
    "tax": 15.71
  }
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`error`|[Error Response](https://developer.salesforce.com/docs/atlas.en-us.252.0.chatterapi.meta/chatterapi/connect_responses_error_response.htm)|List of errors encountered during the processing of the API request.|Small, 63.0|63.0|
|`impactedPolicyVersions`|String[]|List of impacted policy versions.|Small, 63.0|63.0|
|`refund`|[Refund](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-refund-output.md)[]|Refund associated with cancellation operation.|Small, 63.0|63.0|

