---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa52a3b4f28a4b72114b88afc1f1f41e5faaba2d08fbfbb4a898605069a829e7
title: Pay Claim Coverage Payment Detail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/responses/connect-responses-pay-claim-coverage-payment-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-pay-claim-coverage-payment-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 342ae1db8882b3a2f7353964d4eb687011886cd17bd33a9e6c11e2b78407db06
products:
  - Insurance
---

# Pay Claim Coverage Payment Detail

Output representation for paying a claim coverage payment detail.

## JSON Example


```nolang
{
  "claimPaymentSummaryId": "0sDxx0000000001CAA",
  "consumedLimitCount": 5,
  "errors": [],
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
|`claimPayment​SummaryId`|String|ID of the claim payment summary record that's added or updated. This ID links individual claim coverage payment details to the corresponding summary of payments that are processed for a claim.|Small, 66.0|66.0|
|`consumedLimit​Count`|Integer|Total number of coverage units or limit counts that are utilized by this service or transaction.|Small, 66.0|66.0|
|`errors`|[Error Detail](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-error-details.md)[]|Details of the errors that are associated with the API operation.|Big, 65.0|65.0|
|`hasFinancialAuthority`|Boolean|Indicates whether the current user has the financial authority to approve payment of the adjusted amount for the claim coverage payment detail record (`true`) or not (`false`). This property is returned when `shouldCheckFinancialAuthority` is `true` and the claim coverage payment detail is in `Draft` status.|Big, 68.0|68.0|
|`insPolicyLimit​TrackingIds`|String[]|IDs of the insurance policy limit tracking records that are created during the payment process.|Small, 66.0|66.0|
|`isFinancialAuthority​Configured`|Boolean|Indicates whether a User Financial Authority (UFA) record is configured for the current user (`true`) or not (`false`). This property is returned when `shouldCheckFinancialAuthority` is `true` and the claim coverage payment detail is in `Draft` status.|Big, 68.0|68.0|
|`isSuccess`|Boolean|Indicates whether the API operation is successful (`true`) or not (`false`).|Big, 65.0|65.0|
|`paidAmount`|Double|Total amount that's paid.|Small, 66.0|66.0|
|`remainingReserves`|[Remaining Reserve](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-remaining-reserve.md)[]|List of remaining reserves, including the remaining amount and scope of each reserve after the payment is processed.|Small, 68.0|68.0|
|`warnings`|String[]|List of warning messages that are generated when the payment exceeds reserve limits, indicating which reserves are exceeded and by how much. The payment is still processed successfully.|Small, 68.0|68.0|

