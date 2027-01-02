---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f86e3a0b3e3cb2d8095df962d0b2896f5f89b51d2db6e514922dc38c4dcb8399
title: Cancel Claim Coverage Payment Detail Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/invocable-actions/actions-obj-cancel-claim-coverage-payment-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/actions-obj-cancel-claim-coverage-payment-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b3d09c99a8f24a00c56c6f465aa04dfe088592aa7259136e7833900e69e0512f
products:
  - Insurance
---

# Cancel Claim Coverage Payment Detail Action

Cancel payment for a claim coverage payment detail record.

When the `coveragePaymentType` is `Loss`, this action reverses the insurance policy limit tracking data to roll back consumption. This action is available in API version 65.0 and later.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/cancelClaimCvrPaymentDetail`

Where `XX.X` is the latest API version.

**Formats**: JSON

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`cancelClaimCvrPymtDtlInputRep`|Apex-defined|Required. An Apex `ConnectApi.CancelClaimCvrPymtDtlInputRep` record that contains the details to cancel the payment for the claim coverage payment detail record.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`paymentDetailId`|string|ID of the payment detail record for which the payment is canceled.|

## Example

Sample Request


```nolang
{
  "inputs": [
    {
      "cancelClaimCvrPymtDtlInputRep": {
        "claimId": "0clS70000004p9XIAQ",
        "coverageId": "0kPxx000000002fEAA",
        "paymentDetailId": "0l2xx000000003gEAA"
      }
    }
  ]
}
```

Sample Response


```nolang
{
  "actionName": "cancelClaimCvrPaymentDetail",
  "errors": null,
  "invocationId": null,
  "isSuccess": true,
  "outcome": null,
  "outputValues": {
    "paymentDetailId": "5pdS70000004oVfIAI"
  },
  "sortOrder": -1,
  "version": 1
}
```

