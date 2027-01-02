---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aecd0268d517105f322ca633ce48428c3521cff553c60731e4a17184b61a3823
title: Claim Coverage Payment Detail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/responses/connect-responses-create-claim-coverage-payment-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-create-claim-coverage-payment-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f847af8739f3a32f1f0875b565969fc7d00a598a0840caaeaf14ae5171957b3f
products:
  - Insurance
---

# Claim Coverage Payment Detail

Output representation for creating the claim coverage payment detail record.

## JSON Example


```nolang
{
  "adjustedAmount": 200.0,
  "adjustmentReason": "Deductible",
  "paymentDetailId": "0l2xx00000001grAAA",
  "insPolicyLimitTrackingIds": [
    "1TExx0000004DUuGAM",
    "1TExx0000004DUvGAM"
  ],
  "isSuccess": true,
  "errors": []
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`adjustedAmount`|Double|Amount after adjustments are made based on the current standings of the policy limits.|Small, 65.0|65.0|
|`adjustmentReason`|String|Reason for the claim coverage payment detail adjustment, such as deductible, copay, or coinsurance.|Small, 65.0|65.0|
|`errors`|[Error Detail []](connect-responses-error-details.md)|List of errors, including detailed information about each error.|Small, 65.0|65.0|
|`insPolicyLimit​TrackingIds`|List\<String>|IDs of the insurance policy limit tracking records.|Small, 65.0|65.0|
|`isSuccess`|Boolean|Indicates whether the API operation is successful (`true`) or not (`false`).|Small, 65.0|65.0|
|`paymentDetailId`|String|ID of the claim coverage payment detail record that's created.|Small, 65.0|65.0|

