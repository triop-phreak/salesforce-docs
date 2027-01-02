---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7869936fcf84f7b7cba71c1d809e08da974c757f7ae81f5d5a5496a51b676179
title: Process Policy Limits Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/responses/connect-responses-process-policy-limits.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-process-policy-limits.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f435768424e133ff9c9320e7713a98a4ac29dc2cb1e276df58d09024a058f941
products:
  - Insurance
---

# Process Policy Limits Response

Output representation for processing the policy limits for a claim loss item.

## JSON Example


```nolang
{
  "isLimitExceeded": false,
  "insPolicyLimitTrackings": [
    {
      "policyLimitId": "0lYx00000004CvQEAU",
      "category": "Per-Incident Limit",
      "remainingAmount": 3750.00
    }
  ],
  "errors": []
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Error Detail](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-error-details.md)[]|Errors that are shown when the API operation fails.|Big, 65.0|65.0|
|`exceededAmount`|Double|Amount that exceeds the remaining available policy limit in the specified limit currency.|Big, 66.0|66.0|
|`exceededCount`|Integer|Count of coverage units beyond the policy’s allowed unit limit.|Big, 66.0|66.0|
|`insPolicy​LimitTrackings`|[Policy Limit Tracking Details](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-ins-policy-limit-tracking-details.md)[]|List of insurance policy limit tracking details.|Big, 65.0|65.0|
|`isLimit​Exceeded`|Boolean|Indicates whether a limit is exceeded (`true`) or not (`false`).|Big, 65.0|65.0|

