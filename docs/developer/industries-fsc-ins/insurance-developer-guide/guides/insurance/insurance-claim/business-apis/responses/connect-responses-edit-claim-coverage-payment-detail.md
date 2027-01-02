---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dfc6c3d44f4c167eb3e5716b7f9bfebcce1aa0508130b13a30a7a3e047301479
title: Edit Claim Coverage Payment Detail Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/responses/connect-responses-edit-claim-coverage-payment-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-edit-claim-coverage-payment-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fbf8bb9bcd1c8db17d084f3507bcac2304b169413232b59a39995d8e4c5d2ee8
products:
  - Insurance
---

# Edit Claim Coverage Payment Detail Response

Output representation for the edited claim coverage payment detail.

## JSON Example


```nolang
{
  "adjustedAmount": 4500.00,
  "adjustedReason": "Deductible applied",
  "insurancePolicyLimitTrackingIds": [
    "0qOxx0000004CvQEAU",
    "0qOxx0000004CvREAU"
  ],
  "isSuccess": true,
  "errors": []
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`adjustedAmount`|Double|Final amount after all deductions, such as deductibles or co-pays. This field is returned when a Loss item is created and adjustments are applied.|Big, 65.0|65.0|
|`adjustedReason`|String|Reason for the claim coverage payment detail adjustment, such as deductible, copay, or coinsurance.|Big, 65.0|65.0|
|`errors`|[Error Detail](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-error-details.md)[]|Errors details when the operation fails.|Big, 65.0|65.0|
|`insurance​PolicyLimitTracking​Ids`|String[]|Comma-separated IDs of the insurance policy limit tracking records.|Big, 65.0|65.0|
|`isSuccess`|Boolean|Indicates whether the operation is successful (`true`) or not (`false`).|Big, 65.0|65.0|

