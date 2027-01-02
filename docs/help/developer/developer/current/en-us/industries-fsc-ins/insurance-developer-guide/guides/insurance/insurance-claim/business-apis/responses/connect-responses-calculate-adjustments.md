---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa557f575ad89990c3b4582555f4fbf188b720455e2c18eff915e39aec9370c3
title: Calculate Adjustments
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/responses/connect-responses-calculate-adjustments.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-calculate-adjustments.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: adb87de37350d218845d812dec179ae4e851f61ba98c507c681b9f50d9f44a54
products:
  - Insurance
---

# Calculate Adjustments

Output representation of the details for calculating the adjustments for the claim loss item.

## JSON Example


```nolang
{
  "isSuccess": true,
  "adjustedAmount": 1250.00,
  "adjustmentReason": "Deductible applied.",
  "claimCovPaymentAdjustments": [
    {
      "adjustedAmount": 250.00,
      "adjustmentReason": "Deductible"
    }
  ],
  "insPolicyLimitTrackings": [
    {
      "policyLimitId": "0lYx00000004CvQEAU",
      "category": "Per-Incident Limit",
      "remainingAmount": 4750.00
    }
  ],
  "errors": []
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`adjustedAmount`|Double|Amount after adjustments are made based on the current standings of the policy limits.|Big, 65.0|65.0|
|`adjustmentReason`|String|Reason for the claim coverage payment detail adjustment such as deductible, copay, or coinsurance.|Big, 65.0|65.0|
|`claimCov​Payment​Adjustments`|[Claim Coverage Payment Adjustment Details](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-claim-cov-payment-adj-details.md)[]|List of claim coverage payment adjustment details.|Big, 65.0|65.0|
|`errors`|[Error Detail []](connect-responses-error-details.md)|List of errors that are associated with the API request.|Big, 65.0|65.0|
|`insPolicy​LimitTrackings`|[Insurance Policy Limit Tracking Details](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-ins-policy-limit-tracking-details.md)[]|List of insurance policy limit tracking details.|Big, 65.0|65.0|
|`isSuccess`|Boolean|Indicates whether the API operation is successful (`true`) or not (`false`).|Big, 65.0|65.0|

