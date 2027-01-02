---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 79cf3a52bb37fa5f5c58ce7213d39e05b8d116decc10017b8376720ecb269040
title: Pay Ex Gratia Claim Coverage Payment Detail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/responses/connect-responses-pay-ex-gratia-claim-cvr-payment-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-pay-ex-gratia-claim-cvr-payment-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dc58f0c5da3bdb9dc8844c645fd704c32520d2acae7568cff7ef97f629729ff8
products:
  - Insurance
---

# Pay Ex Gratia Claim Coverage Payment Detail

Output representation for the details of the ex gratia payment that’s made for the claim coverage payment detail.

## JSON Example


```nolang
{
  "claimPaymentSummaryId": "0sDxx0000000001CAA",
  "consumedLimitCount": 5,
  "errors": [],
  "exceededAmount": 1500.00,
  "exceededCount": 2,
  "hasFinancialAuthority": true,
  "insPolicyLimitTrackingIds": [
    "0qOxx0000004CvQEAU",
    "0qOxx0000004CvREAU"
  ],
  "isFinancialAuthorityConfigured": true,
  "isSuccess": true,
  "paidAmount": 5000.00,
  "remainingReserves": [
    {
      "remainingReserveAmount": 2500.00,
      "reserveLimitRecordId": null,
      "scope": "ClaimCoverage"
    },
    {
      "remainingReserveAmount": 8000.00,
      "reserveLimitRecordId": null,
      "scope": "Claim"
    }
  ],
  "warnings": []
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`claimPayment​SummaryId`|String|ID of the claim payment summary record that’s added or updated. This ID links individual claim coverage payment details to the corresponding summary of payments that are processed for a claim.|Small, 66.0|66.0|
|`consumedLimit​Count`|Integer|Total number of coverage units or limit counts that are utilized by this service or transaction.|Small, 66.0|66.0|
|`errors`|[Error Detail](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-error-details.md)[]|Error details that are shown when the API operation fails.|Small, 66.0|66.0|
|`exceededAmount`|Double|Excess amount that’s paid above the limits.|Small, 66.0|66.0|
|`exceededCount`|Integer|Number of coverage units or counts that are paid above the policy limits. This occurs when payments exceed the allowable limits, such as in discretionary ex gratia payments.|Small, 66.0|66.0|
|`hasFinancialAuthority`|Boolean|Indicates whether the current user has the financial authority to approve payment of the adjusted amount for the claim coverage payment detail record (`true`) or not (`false`). This property is returned when `shouldCheckFinancialAuthority` is `true` and the claim coverage payment detail is in `Draft` status.|Big, 68.0|68.0|
|`insPolicyLimit​TrackingIds`|String[]|IDs of the insurance policy limit tracking records that are created during the ex gratia payment process.|Small, 66.0|66.0|
|`isFinancialAuthority​Configured`|Boolean|Indicates whether a User Financial Authority (UFA) record is configured for the current user (`true`) or not (`false`). This property is returned when `shouldCheckFinancialAuthority` is `true` and the claim coverage payment detail is in `Draft` status.|Big, 68.0|68.0|
|`isSuccess`|Boolean|Indicates whether the API operation is successful (`true`) or not (`false`).|Small, 66.0|66.0|
|`paidAmount`|Double|Total amount that’s paid towards ex gratia.|Small, 66.0|66.0|
|`remainingReserves`|[Remaining Reserve](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-remaining-reserve.md)[]|List of remaining reserves, including the remaining amount and scope of each reserve after the payment is processed.|Small, 68.0|68.0|
|`warnings`|String[]|List of warning messages that are generated when the payment exceeds reserve limits, indicating which reserves are exceeded and by how much. The payment is still processed successfully.|Small, 68.0|68.0|

