---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f8fa96594cbf1c071a51832db1a6b6165d9b9e92f6cd6f0ad8b987cdfc0e606d
title: Pay Ex Gratia Claim Coverage Payment Detail Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/invocable-actions/actions-obj-pay-ex-gratia-claim-cvr-payment-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/actions-obj-pay-ex-gratia-claim-cvr-payment-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9156a4aa6993b17c877f295614f993cc3b4cb74a8a60209c14d9a9dee203eafe
products:
  - Insurance
---

# Pay Ex Gratia Claim Coverage Payment Detail Action

Process ex gratia payments for the claim coverage payment detail record when the adjusted amount is greater than the policy limit amount or count or both.

This action is available in API version 66.0 and later.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/payExGratiaClaimCvrPymtDetail`

Where `XX.X` is the latest API version.

**Formats**: JSON, XML

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`payExGratiaClaimCvrPymtDtlInputRep`|Apex-defined|Required. An Apex [`ConnectApi.PayExGratiaClaimCvrPymtDtlInputRep`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-pay-ex-gratia-claim-cvr-pymt-dtl-input-re.md) record that contains the details to process the ex gratia payment.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`payExGratiaClaimCvrPymtDtlRep`|Apex-defined|An Apex [`ConnectApi.PayExGratiaClaimCvrPymtDtlRep`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-pay-ex-gratia-claim-cvr-pymt-dtl-rep.md) record that contains the ex gratia payment details.|

## Example

**POST**

This sample request is for the Pay Ex Gratia Claim Coverage Payment Detail action.


```nolang
{
  "inputs": [
    {
      "payExGratiaClaimCvrPymtDtlInputRep": {
        "claimId": "0Zkxx0000000001CAA",
        "coverageId": "0kPxx0000000001CAA",
        "paymentDetailId": "0k5xx0000000001AAA",
        "reason": "Ex gratia payment approved for customer satisfaction.",
        "shouldCheckFinancialAuthority": true,
        "shouldVerifyReserveLimit": true
      }
    }
  ]
}
```

This sample response is for the Pay Ex Gratia Claim Coverage Payment Detail action.


```nolang
[
  {
    "actionName": "payExGratiaClaimCvrPymtDetail",
    "errors": null,
    "invocationId": null,
    "isSuccess": true,
    "outcome": null,
    "outputValues": {
      "payExGratiaClaimCvrPymtDtlRep": {
        "claimPaymentSummaryId": "0sDxx0000000001CAA",
        "consumedLimitCount": 5,
        "exceededAmount": 1500,
        "exceededCount": 2,
        "hasFinancialAuthority": true,
        "insPolicyLimitTrackingIds": [
          "0qOxx0000004CvQEAU",
          "0qOxx0000004CvREAU"
        ],
        "isFinancialAuthorityConfigured": true,
        "isSuccess": true,
        "paidAmount": 5000,
        "remainingReserves": [
          {
            "remainingReserveAmount": 2500.00,
            "reserveLimitRecordId": null,
            "scope": "ClaimCoverage"
          }
        ],
        "warnings": []
      }
    },
    "sortOrder": -1,
    "version": 1
  }
]
```

