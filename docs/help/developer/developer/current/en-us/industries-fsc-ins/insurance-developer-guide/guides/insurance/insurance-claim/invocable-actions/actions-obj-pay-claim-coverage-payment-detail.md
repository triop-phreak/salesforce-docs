---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e467793e92c09b67f4f93ab0a9adef458280bff62150e92fb6cbf2ee62bb8379
title: Pay Claim Coverage Payment Detail Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/invocable-actions/actions-obj-pay-claim-coverage-payment-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/actions-obj-pay-claim-coverage-payment-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 77c52982d720442d43048610326796a4a06ac93ee0ca30c019ffe6edda58552c
products:
  - Insurance
---

# Pay Claim Coverage Payment Detail Action

Initiate the payment for a claim coverage payment detail record, track the policy limit consumption for the payout, and update the status of the claim coverage payment detail record to Paid.

This action is available in API version 65.0 and later.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/payClaimCvrPaymentDetail`

Where `XX.X` is the latest API version.

**Formats**: JSON

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`payClaimCvrPymtDtlInputRep`|Apex-defined|Required. An Apex [`ConnectApi.PayClaimCvrPymtDtlInputRep`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-pay-claim-cvr-pymt-dtl-input-re.md) record that contains the details of the claim coverage payment detail to be paid.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`payClaimCvrPymtDtlOutputRep`|Apex-defined|An Apex [`ConnectApi.PayClaimCvrPymtDtlOutputRep`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-pay-claim-cvr-pymt-dtl-output-re.md) record that contains the details of the payment status.|

## Example

Sample Request


```nolang
{
  "inputs": [
    {
      "payClaimCvrPymtDtlInputRep": {
        "claimId": "0Zkxx000000001dEAA",
        "coverageId": "0kPxx000000002fEAA",
        "paymentDetailId": "5pdS70000004oVfIAI",
        "shouldCheckFinancialAuthority": true,
        "shouldVerifyReserveLimit": true
      }
    }
  ]
}
```

Sample Response


```nolang
[
  {
    "actionName": "payClaimCvrPaymentDetail",
    "errors": null,
    "invocationId": null,
    "isSuccess": true,
    "outcome": null,
    "outputValues": {
      "payClaimCvrPymtDtlOutputRep": {
        "isSuccess": true,
        "hasFinancialAuthority": true,
        "isFinancialAuthorityConfigured": true,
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

